
import { Student, Teacher, Gender, UserRole, AttendanceStatus } from './types';

export const MOCK_TEACHERS: Teacher[] = [
  { id: 't1', fullName: 'عبدالله محمود', gender: Gender.MALE, phone: '0111223344', email: 'abd@example.com', address: 'القاهرة', hireDate: '2023-01-01', monthlySalary: 3000, qualification: 'ليسانس أزهر', isActive: true },
  { id: 't2', fullName: 'سارة أحمد', gender: Gender.FEMALE, phone: '0111223355', email: 'sara@example.com', address: 'الجيزة', hireDate: '2023-05-15', monthlySalary: 2500, qualification: 'خريجة معهد القراءات', isActive: true },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 's1', fullName: 'محمد أحمد السيد', gender: Gender.MALE, birthDate: '2013-03-15', phone: '0123456789', parentPhone: '0198765432', address: 'المعادي', teacherId: 't1', enrollmentDate: '2024-09-01', monthlyFee: 200, isActive: true, fingerprintId: 'F-101' },
  { id: 's2', fullName: 'فاطمة حسن علي', gender: Gender.FEMALE, birthDate: '2014-06-10', phone: '0123456788', parentPhone: '0198765431', address: 'حلوان', teacherId: 't2', enrollmentDate: '2024-09-10', monthlyFee: 200, isActive: true, fingerprintId: 'F-102' },
  { id: 's3', fullName: 'يوسف إبراهيم', gender: Gender.MALE, birthDate: '2012-11-20', phone: '0123456787', parentPhone: '0198765430', address: 'المهندسين', teacherId: 't1', enrollmentDate: '2024-10-01', monthlyFee: 250, isActive: true, fingerprintId: 'F-103' },
];

export const NAVIGATION = [
  { name: 'لوحة التحكم', path: '/', icon: 'LayoutDashboard' },
  { name: 'جهاز البصمة', path: '/scanner', icon: 'Fingerprint' },
  { name: 'الطلاب', path: '/students', icon: 'Users' },
  { name: 'المعلمون', path: '/teachers', icon: 'GraduationCap' },
  { name: 'الحضور والغياب', path: '/attendance', icon: 'CheckSquare' },
  { name: 'المحاسبة', path: '/accounting', icon: 'BadgeDollarSign' },
  { name: 'الإعدادات', path: '/settings', icon: 'Settings' },
];

export const EXPENSE_CATEGORIES = [
  'رواتب',
  'إيجار',
  'كهرباء وماء',
  'صيانة',
  'قرطاسية وكتب',
  'نظافة',
  'أخرى',
];
