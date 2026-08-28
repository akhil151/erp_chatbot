export type UserRole = 'student' | 'faculty' | 'admin';

export interface User {
  id: number;
  email: string;
  full_name: string;
  role: UserRole;
  student_id?: number | null;
  faculty_id?: number | null;
  student_profile?: StudentProfile;
  faculty_profile?: FacultyProfile;
}

export interface StudentProfile {
  id: number;
  register_number: string;
  department: string;
  semester: number;
  section: string;
  date_of_birth?: string;
  contact_number?: string;
  address?: string;
  academic_year: string;
}

export interface FacultyProfile {
  id: number;
  employee_id: string;
  department: string;
  designation: string;
  contact_number?: string;
  qualification?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface IntentDebugInfo {
  detected_intent: string;
  confidence: number;
  extracted_entities: Record<string, any>;
  context_slots_used: Record<string, any>;
  service_called?: string;
  was_authorized: boolean;
  latency_ms: number;
}

export interface ChatMessage {
  id: number;
  sender: 'user' | 'assistant';
  content: string;
  intent?: string;
  confidence?: number;
  entities?: Record<string, any>;
  structured_data?: Record<string, any>;
  suggested_followups?: string[];
  debug?: IntentDebugInfo;
  was_authorized?: boolean;
  latency_ms?: number;
  created_at: string;
}

export interface ChatSession {
  id: number;
  user_id: number;
  title: string;
  created_at: string;
  updated_at: string;
  messages: ChatMessage[];
}

export interface MarkRecord {
  id: number;
  student_register_number: string;
  student_name: string;
  subject_code: string;
  subject_name: string;
  exam_type: string;
  score: number;
  max_marks: number;
  percentage: number;
  grade?: string;
  remarks?: string;
  exam_date?: string;
}

export interface AttendanceRecord {
  id: number;
  student_register_number: string;
  student_name: string;
  subject_code: string;
  subject_name: string;
  total_classes: number;
  attended_classes: number;
  percentage: number;
  status: string;
}

export interface FeeRecord {
  id: number;
  student_register_number: string;
  student_name: string;
  fee_type: string;
  academic_term: string;
  amount_due: number;
  amount_paid: number;
  balance_amount: number;
  due_date: string;
  status: string;
  payment_date?: string;
}

export interface TimetableSlot {
  id: number;
  department: string;
  semester: number;
  section: string;
  day_of_week: string;
  period_number: number;
  start_time: string;
  end_time: string;
  subject_code: string;
  subject_name: string;
  faculty_name: string;
  room_number: string;
}

export interface SubjectItem {
  id: number;
  code: string;
  name: string;
  short_name?: string;
  department: string;
  semester: number;
  credits: number;
}

export interface FacultyClassItem {
  id: number;
  faculty_id: number;
  subject_id: number;
  department: string;
  semester: number;
  section: string;
  academic_year: string;
  subject_code?: string;
  subject_name?: string;
  credits?: number;
  total_students?: number;
}

export type AppView =
  | 'overview'
  | 'chat'
  | 'marks'
  | 'attendance'
  | 'fees'
  | 'timetable'
  | 'subjects'
  | 'faculty_classes'
  | 'admin'
  | 'profile';

export type AIOrbState = 'idle' | 'input' | 'processing' | 'response' | 'error' | 'success';

