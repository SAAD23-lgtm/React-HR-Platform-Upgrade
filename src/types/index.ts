// Employee Types
export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  joinDate: string;
  salary: number;
  status: 'active' | 'inactive' | 'on_leave' | 'terminated';
  avatar?: string;
  address?: string;
  emergencyContact?: string;
  nationalId?: string;
  bankAccount?: string;
  bankName?: string;
  contractType: 'full_time' | 'part_time' | 'contract' | 'intern';
  education?: string;
  skills: string[];
  birthDate?: string;
  gender: 'male' | 'female';
}

// Task Types
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedToName: string;
  createdBy: string;
  createdByName: string;
  createdAt: string;
  updatedAt: string;
  dueDate: string;
  completedAt?: string;
  status: TaskStatus;
  priority: TaskPriority;
  department: string;
  tags: string[];
  attachments: string[];
  comments: TaskComment[];
  progress: number;
}

export interface TaskComment {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

// Department Types
export interface Department {
  id: string;
  name: string;
  description: string;
  manager: string;
  managerId: string;
  employeeCount: number;
  budget: number;
  location?: string;
  goals?: string;
  createdAt: string;
}

// Attendance Types
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'half_day';

export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus;
  workHours: number;
  overtime: number;
  notes?: string;
  location?: string;
}

// Leave Request Types
export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type LeaveType = 'annual' | 'sick' | 'emergency' | 'unpaid' | 'maternity' | 'paternity';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  requestedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  attachments: string[];
}

// Payroll Types
export interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  month: string;
  year: number;
  baseSalary: number;
  allowances: Allowance[];
  deductions: Deduction[];
  overtime: number;
  bonus: number;
  totalEarnings: number;
  totalDeductions: number;
  netSalary: number;
  status: 'draft' | 'processed' | 'paid';
  paidAt?: string;
  paymentMethod?: string;
}

export interface Allowance {
  id: string;
  name: string;
  amount: number;
  type: 'housing' | 'transportation' | 'food' | 'phone' | 'other';
}

export interface Deduction {
  id: string;
  name: string;
  amount: number;
  type: 'tax' | 'insurance' | 'loan' | 'absence' | 'other';
}

// Performance Review Types
export interface PerformanceReview {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  reviewerId: string;
  reviewerName: string;
  reviewPeriod: string;
  reviewDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  overallRating: number;
  categories: PerformanceCategory[];
  goals: PerformanceGoal[];
  strengths: string[];
  improvements: string[];
  comments: string;
  employeeComments?: string;
}

export interface PerformanceCategory {
  id: string;
  name: string;
  rating: number;
  maxRating: number;
  weight: number;
  comments: string;
}

export interface PerformanceGoal {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'overdue';
  progress: number;
}

// Recruitment Types
export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full_time' | 'part_time' | 'contract' | 'intern';
  description: string;
  requirements: string[];
  responsibilities: string[];
  salaryMin?: number;
  salaryMax?: number;
  benefits: string[];
  status: 'draft' | 'published' | 'closed' | 'filled';
  postedAt?: string;
  deadline?: string;
  applicants: number;
}

export interface Applicant {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  resume: string;
  coverLetter?: string;
  status: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  appliedAt: string;
  notes?: string;
  rating?: number;
}

// Document Types
export interface Document {
  id: string;
  name: string;
  type: 'contract' | 'id' | 'certificate' | 'report' | 'policy' | 'other';
  category: string;
  employeeId?: string;
  employeeName?: string;
  department?: string;
  fileUrl: string;
  fileSize: number;
  uploadedBy: string;
  uploadedAt: string;
  expiryDate?: string;
  tags: string[];
  isConfidential: boolean;
}

// Training Types
export interface Training {
  id: string;
  title: string;
  description: string;
  type: 'online' | 'in_person' | 'workshop' | 'seminar';
  category: string;
  instructor: string;
  startDate: string;
  endDate: string;
  duration: number; // in hours
  location?: string;
  maxParticipants: number;
  enrolled: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  materials: string[];
}

export interface TrainingEnrollment {
  id: string;
  trainingId: string;
  trainingTitle: string;
  employeeId: string;
  employeeName: string;
  enrolledAt: string;
  status: 'enrolled' | 'in_progress' | 'completed' | 'dropped';
  progress: number;
  certificate?: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  newHiresThisMonth: number;
  terminatedThisMonth: number;
  totalDepartments: number;
  pendingTasks: number;
  completedTasks: number;
  overdueTasks: number;
  todayAttendance: number;
  absentToday: number;
  pendingLeaves: number;
  approvedLeaves: number;
  monthlySalary: number;
  totalPayroll: number;
  openPositions: number;
  totalApplicants: number;
  upcomingTrainings: number;
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category: 'task' | 'leave' | 'attendance' | 'payroll' | 'performance' | 'recruitment' | 'general';
  createdAt: string;
  read: boolean;
  link?: string;
}

// Activity Log
export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entityType: 'employee' | 'task' | 'department' | 'leave' | 'attendance' | 'payroll' | 'document';
  entityId?: string;
  entityName?: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
}

// Settings
export interface CompanySettings {
  name: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxNumber?: string;
  commercialRegister?: string;
  workingHours: {
    start: string;
    end: string;
    workingDays: number[];
  };
  leavePolicy: {
    annualDays: number;
    sickDays: number;
    emergencyDays: number;
  };
  currency: string;
  timezone: string;
  language: string;
}

// User/Admin Types
export interface User {
  id: string;
  employeeId?: string;
  name: string;
  email: string;
  position?: string;
  role: 'super_admin' | 'admin' | 'hr_manager' | 'department_manager' | 'employee';
  permissions: string[];
  lastLogin?: string;
  isActive: boolean;
  createdAt: string;
}
