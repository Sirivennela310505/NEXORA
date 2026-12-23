from io import BytesIO

from fastapi import APIRouter, File, HTTPException, Request, UploadFile, status
from pypdf import PdfReader

from app.core.security import SlidingWindowRateLimiter

router = APIRouter()

MAX_PDF_BYTES = 5 * 1024 * 1024  # 5 MB hard limit
resume_rate_limiter = SlidingWindowRateLimiter(max_requests=25, window_seconds=60)


@router.post("/extract-pdf")
async def extract_resume_pdf(
    request: Request,
    file: UploadFile = File(...),
):
    """Parse an uploaded resume PDF strictly in memory (no disk or DB storage)."""
    client_ip = request.client.host if request.client else "unknown"
    resume_rate_limiter.check(f"resume:{client_ip}")

    filename = (file.filename or "").lower()
    if not filename.endswith(".pdf"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please upload a valid .pdf resume file.",
        )

    raw = await file.read(MAX_PDF_BYTES + 1)
    if len(raw) > MAX_PDF_BYTES:
        raise HTTPException(
            status_code=413,
            detail="PDF file is too large. Please upload a resume smaller than 5 MB.",
        )

    if not raw.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid PDF format. The uploaded file does not appear to be a real PDF.",
        )

    try:
        reader = PdfReader(BytesIO(raw))
        pages_text: list[str] = []
        for page in reader.pages:
            pages_text.append(page.extract_text() or "")
        extracted = "\n".join(pages_text).strip()
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Could not read text from this PDF. Make sure it is not password-protected or scanned as an image.",
        )

    if not extracted:
        raise HTTPException(
            status_code=422,
            detail="No selectable text found! This looks like a scanned/image PDF — ATS parsers cannot read it. Export a text-based PDF instead.",
        )

    words = extracted.split()
    return {
        "filename": file.filename,
        "pages": len(reader.pages),
        "word_count": len(words),
        "text": extracted,
    }
