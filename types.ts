
export enum UserRole {
  ADMIN = 'admin',
  ACCOUNTANT = 'accountant',
  TEACHER = 'teacher',
  DATA_ENTRY = 'data_entry'
}

export enum Gender {
  MALE = 'ذكر',
  FEMALE = 'أنثى'
}

export enum AttendanceStatus {
  PRESENT = 'حاضر',
  ABSENT = 'غائب',
  EXCUSED = 'غائب بعذر',
  LATE = 'متأخر'
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

export interface SystemSettings {
  centerName: string;
  phone: string;
  email: string;
  address: string;
  defaultMonthlyFee: number;
  salaryDay: number;
  enableFingerprintAutoAbsent: boolean;
  enablePaymentAlerts: boolean;
  enableBirthdayAlerts: boolean;
  enableNotifications: boolean;
  theme: 'light' | 'dark' | 'system';
  // Security Fields
  adminPassword?: string;
  securityQuestion?: string;
  securityAnswer?: string;
  // Dynamic Fee Categories
  feeCategories: string[];
}

export interface Student {
  id: string;
  fullName: string;
  gender: Gender;
  birthDate: string;
  phone: string;
  parentPhone: string;
  address: string;
  teacherId: string;
  enrollmentDate: string;
  monthlyFee: number;
  notes?: string;
  isActive: boolean;
  fingerprintId?: string;
}

export interface Teacher {
  id: string;
  fullName: string;
  gender: Gender;
  phone: string;
  email: string;
  address: string;
  hireDate: string;
  monthlySalary: number;
  qualification: string;
  isActive: boolean;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
  recordedBy: string;
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  month: number;
  year: number;
  paymentDate: string;
  method: 'نقدي' | 'تحويل';
  category: string; // New: To distinguish between Monthly fees, Books, Uniforms, etc.
  notes?: string;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  description: string;
  expenseDate: string;
  month: number;
  year: number;
}
