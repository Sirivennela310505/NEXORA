from io import BytesIO

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from pypdf import PdfReader

from app.database import models
from app.dependencies import get_current_user

router = APIRouter()

MAX_PDF_BYTES = 5 * 1024 * 1024  # 5 MB hard limit


@router.post("/extract-pdf")
async def extract_resume_pdf(
    file: UploadFile = File(...),
    _current_user: models.User = Depends(get_current_user),
):
    filename = (file.filename or "").lower()
    if not filename.endswith(".pdf"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please upload a valid .pdf resume file.",
        )

    raw = await file.read(MAX_PDF_BYTES + 1)
    if len(raw) > MAX_PDF_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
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
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="No selectable text found! This looks like a scanned/image PDF — ATS parsers cannot read it. Export a text-based PDF instead.",
        )

    words = extracted.split()
    return {
        "filename": file.filename,
        "pages": len(reader.pages),
        "word_count": len(words),
        "text": extracted,
    }
