import { API_URL } from './config';

const TOKEN_KEY = 'nexora_access_token_v2';

export interface BackendUser {
  id: number;
  full_name: string;
  email: string;
  role: string;
  roll_number?: string | null;
  student_class: '10th' | 'inter' | 'btech';
  board_or_stream?: string | null;
  exam_track?: string | null;
  btech_domain?: string | null;
  year_or_grade?: string | null;
  institution?: string | null;
  is_active: boolean;
  last_login_at?: string | null;
  created_at?: string | null;
}

export interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
  student_class: '10th' | 'inter' | 'btech';
  board_or_stream?: string;
  exam_track?: string;
  btech_domain?: string;
  year_or_grade?: string;
  institution?: string;
}

export interface DashboardSummary {
  student_class: string;
  track_key: string;
  roll_number?: string | null;
  total_items: number;
  completed_items: number;
  upcoming_items: number;
  tasks_total: number;
  tasks_completed: number;
  assessments_taken: number;
  average_score?: number | null;
  notes_count: number;
  resources_available: number;
  opportunities_available: number;
  skill_gap_score: number;
  last_login?: string | null;
}

export interface BackendTask {
  id: number;
  title: string;
  category: string;
  duration_minutes: number;
  completed: boolean;
  created_at: string;
}

export interface BackendNote {
  id: number;
  title: string;
  subject: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface BackendResource {
  id: number;
  slug: string;
  title: string;
  provider: string;
  student_class: string;
  domain: string;
  subject?: string | null;
  resource_type: string;
  difficulty: string;
  duration?: string | null;
  url: string;
  summary?: string | null;
  tags: string[];
  is_featured: boolean;
}

export interface BackendOpportunity {
  id: number;
  title: string;
  organization?: string | null;
  category?: string | null;
  student_class?: string | null;
  domain?: string | null;
  location?: string | null;
  eligibility?: string | null;
  deadline?: string | null;
  compensation?: string | null;
  url?: string | null;
  description?: string | null;
  related_goal?: string | null;
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
        ...(options.headers || {}),
      },
    });

    if (response.status === 204) {
      return undefined as T;
    }

    let data: any = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      const detail =
        typeof data?.detail === 'string'
          ? data.detail
          : Array.isArray(data?.detail)
          ? data.detail[0]?.msg || 'Validation error'
          : response.status === 404
          ? 'API endpoint not found (backend may not be deployed yet).'
          : response.statusText || `Request failed (HTTP ${response.status})`;
      throw new Error(detail);
    }

    return data as T;
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      throw new Error('Server request timed out. Please ensure the backend server is running.');
    }
    throw err;
  } finally {
    window.clearTimeout(timer);
  }
}

// Health check
export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await request<{ status: string }>('/api/health');
    return res?.status === 'ok';
  } catch {
    return false;
  }
}

// Auth
export async function registerUser(payload: RegisterPayload): Promise<{ message: string; user: BackendUser }> {
  return request<{ message: string; user: BackendUser }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function loginUser(payload: { email: string; password: string }): Promise<{
  access_token: string;
  token_type: string;
  expires_in_minutes: number;
  user: BackendUser;
}> {
  const res = await request<{
    access_token: string;
    token_type: string;
    expires_in_minutes: number;
    user: BackendUser;
  }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  setToken(res.access_token);
  return res;
}

export async function logoutUser(): Promise<void> {
  try {
    if (getToken()) {
      await request('/api/auth/logout', { method: 'POST' });
    }
  } finally {
    setToken(null);
  }
}

export async function getMe(): Promise<BackendUser> {
  return request<BackendUser>('/api/auth/me');
}

export async function changePassword(current_password: string, new_password: string): Promise<{ message: string }> {
  return request<{ message: string }>('/api/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ current_password, new_password }),
  });
}

// Dashboard & Stats
export async function getDashboardSummary(): Promise<DashboardSummary> {
  return request<DashboardSummary>('/api/dashboard/');
}

export async function getDatasetStats(): Promise<{
  skills: number;
  resources: number;
  opportunities: number;
  questions: number;
  users: number;
}> {
  return request('/api/catalog/stats');
}

// Catalog Resources
export async function fetchCatalogResources(params?: {
  student_class?: string;
  domain?: string;
  search?: string;
}): Promise<BackendResource[]> {
  const q = new URLSearchParams();
  if (params?.student_class) q.set('student_class', params.student_class);
  if (params?.domain) q.set('domain', params.domain);
  if (params?.search) q.set('search', params.search);
  const qs = q.toString();
  return request<BackendResource[]>(`/api/catalog/resources${qs ? `?${qs}` : ''}`);
}

// Opportunities
export async function getOpportunities(params?: { domain?: string; show_all?: boolean }): Promise<BackendOpportunity[]> {
  const q = new URLSearchParams();
  if (params?.domain) q.set('domain', params.domain);
  if (params?.show_all) q.set('show_all', 'true');
  const qs = q.toString();
  return request<BackendOpportunity[]>(`/api/opportunities/${qs ? `?${qs}` : ''}`);
}

export async function saveOpportunity(opportunityId: number): Promise<BackendOpportunity> {
  return request<BackendOpportunity>(`/api/opportunities/${opportunityId}/save`, { method: 'POST' });
}

// Tasks & Notes
export async function fetchStudyTasks(): Promise<BackendTask[]> {
  return request<BackendTask[]>('/api/workspace/tasks');
}

export async function createStudyTask(body: {
  title: string;
  category?: string;
  duration_minutes?: number;
}): Promise<BackendTask> {
  return request<BackendTask>('/api/workspace/tasks', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function updateStudyTask(
  taskId: number,
  body: { completed?: boolean; title?: string }
): Promise<BackendTask> {
  return request<BackendTask>(`/api/workspace/tasks/${taskId}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export async function deleteStudyTask(taskId: number): Promise<void> {
  return request<void>(`/api/workspace/tasks/${taskId}`, { method: 'DELETE' });
}

export async function fetchStudyNotes(): Promise<BackendNote[]> {
  return request<BackendNote[]>('/api/workspace/notes');
}

export async function createStudyNote(body: { title: string; subject: string; content: string }): Promise<BackendNote> {
  return request<BackendNote>('/api/workspace/notes', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function deleteStudyNote(noteId: number): Promise<void> {
  return request<void>(`/api/workspace/notes/${noteId}`, { method: 'DELETE' });
}

// Profile & Roadmap
export async function getProfile(): Promise<any> {
  return request<any>('/api/profile/');
}

export async function updateProfile(data: any): Promise<any> {
  return request<any>('/api/profile/', { method: 'PUT', body: JSON.stringify(data) });
}

export async function getRoadmap(): Promise<any> {
  return request<any>('/api/roadmap/');
}

export async function updateRoadmapTopic(topicId: number, status: string): Promise<any> {
  return request<any>(`/api/roadmap/topics/${topicId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

// Assessments
export async function startAssessment(domain?: string): Promise<any> {
  const qs = domain ? `?domain=${encodeURIComponent(domain)}` : '';
  return request<any>(`/api/assessments/start${qs}`, { method: 'POST' });
}

export async function submitAssessment(assessmentId: number, answers: string[]): Promise<any> {
  return request<any>(`/api/assessments/${assessmentId}/submit`, {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });
}

export async function getAssessmentHistory(): Promise<any[]> {
  return request<any[]>('/api/assessments/history');
}

// Simulator & AI
export async function runWhatIf(data: { goal: string; current_study_minutes: number; target_months: number }): Promise<any> {
  return request<any>('/api/simulator/run', { method: 'POST', body: JSON.stringify(data) });
}

export async function chatAI(message: string): Promise<any> {
  return request<any>('/api/ai-navigator/chat', { method: 'POST', body: JSON.stringify({ message }) });
}

export interface BackendOnboarding {
  id?: number;
  user_id?: number;
  goal: string;
  education_stage?: string | null;
  current_skill_level?: string | null;
  known_technologies?: string | null;
  experience_level?: string | null;
  study_time_per_week?: number | null;
  target_timeline_months?: number | null;
  learning_style?: string | null;
  other_answers?: string | null;
}

export async function getOnboardingPreferences(): Promise<BackendOnboarding> {
  return request<BackendOnboarding>('/api/onboarding');
}

export async function saveOnboardingPreferences(data: BackendOnboarding): Promise<BackendOnboarding> {
  return request<BackendOnboarding>('/api/onboarding', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// Resume PDF Extraction (in-memory secure backend parsing)
export async function extractResumePdf(file: File): Promise<{
  filename: string;
  pages: number;
  word_count: number;
  text: string;
}> {
  const form = new FormData();
  form.append('file', file);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(`${API_URL}/api/resume/extract-pdf`, {
      method: 'POST',
      signal: controller.signal,
      headers: { ...authHeaders() },
      body: form,
    });
    let data: any = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    if (!response.ok) {
      const detail =
        response.status === 413
          ? 'PDF file is too large (max 4.5 MB on Vercel).'
          : data?.detail || response.statusText || `PDF extraction failed (HTTP ${response.status})`;
      throw new Error(detail);
    }
    return data;
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      throw new Error('PDF upload timed out. Please try a smaller text-based PDF.');
    }
    throw err;
  } finally {
    window.clearTimeout(timer);
  }
}
