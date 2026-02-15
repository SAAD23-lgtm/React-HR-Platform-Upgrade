import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Employee,
  Task,
  Department,
  Attendance,
  LeaveRequest,
  Payroll,
  PerformanceReview,
  JobPosting,
  Applicant,
  Document,
  Training,
  TrainingEnrollment,
  DashboardStats,
  Notification,
  ActivityLog,
  CompanySettings,
  User,
  TaskStatus,
  LeaveStatus,
  TaskComment,
} from '@/types';

// Generate IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

// Initial sample data
const initialEmployees: Employee[] = [
  {
    id: '1',
    name: 'أحمد محمد العمري',
    email: 'ahmed@company.com',
    phone: '0501234567',
    position: 'مدير الموارد البشرية',
    department: 'الموارد البشرية',
    joinDate: '2022-01-15',
    salary: 25000,
    status: 'active',
    address: 'الرياض، حي العليا، شارع الملك فهد',
    emergencyContact: '0509876543',
    nationalId: '1234567890',
    bankAccount: 'SA0380000000608010167519',
    bankName: 'البنك الأهلي',
    contractType: 'full_time',
    education: 'بكالوريوس إدارة أعمال',
    skills: ['إدارة الموارد البشرية', 'القيادة', 'حل المشكلات'],
    birthDate: '1985-03-20',
    gender: 'male',
  },
  {
    id: '2',
    name: 'سارة عبدالله السالم',
    email: 'sara@company.com',
    phone: '0502345678',
    position: 'مديرة المشاريع التقنية',
    department: 'تقنية المعلومات',
    joinDate: '2022-03-20',
    salary: 22000,
    status: 'active',
    address: 'جدة، حي الشاطئ',
    emergencyContact: '0508765432',
    nationalId: '1098765432',
    bankAccount: 'SA0380000000608010167520',
    bankName: 'بنك الرياض',
    contractType: 'full_time',
    education: 'ماجستير علوم الحاسب',
    skills: ['إدارة المشاريع', 'Agile', 'Scrum', ' leadership'],
    birthDate: '1990-07-15',
    gender: 'female',
  },
  {
    id: '3',
    name: 'خالد سعد الرشيد',
    email: 'khaled@company.com',
    phone: '0503456789',
    position: 'مطور برمجيات أول',
    department: 'تقنية المعلومات',
    joinDate: '2022-06-10',
    salary: 18000,
    status: 'active',
    address: 'الدمام، حي الفيصلية',
    emergencyContact: '0507654321',
    nationalId: '1122334455',
    bankAccount: 'SA0380000000608010167521',
    bankName: 'البنك السعودي الفرنسي',
    contractType: 'full_time',
    education: 'بكالوريوس هندسة برمجيات',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS'],
    birthDate: '1992-11-08',
    gender: 'male',
  },
  {
    id: '4',
    name: 'نورة فهد الحربي',
    email: 'noura@company.com',
    phone: '0504567890',
    position: 'محاسبة أولى',
    department: 'المالية',
    joinDate: '2022-02-01',
    salary: 15000,
    status: 'on_leave',
    address: 'الرياض، حي النرجس',
    emergencyContact: '0506543210',
    nationalId: '2233445566',
    bankAccount: 'SA0380000000608010167522',
    bankName: 'البنك العربي الوطني',
    contractType: 'full_time',
    education: 'بكالوريوس محاسبة',
    skills: ['المحاسبة المالية', 'Excel', 'SAP', 'التقارير المالية'],
    birthDate: '1988-05-25',
    gender: 'female',
  },
  {
    id: '5',
    name: 'فهد محمد القحطاني',
    email: 'fahad@company.com',
    phone: '0505678901',
    position: 'مدير المبيعات',
    department: 'المبيعات',
    joinDate: '2021-11-15',
    salary: 20000,
    status: 'active',
    address: 'مكة المكرمة، حي العزيزية',
    emergencyContact: '0505432109',
    nationalId: '3344556677',
    bankAccount: 'SA0380000000608010167523',
    bankName: 'بنك الجزيرة',
    contractType: 'full_time',
    education: 'بكالوريوس تسويق',
    skills: ['إدارة المبيعات', 'التفاوض', 'بناء العلاقات', 'CRM'],
    birthDate: '1983-09-12',
    gender: 'male',
  },
  {
    id: '6',
    name: 'منى سالم الدوسري',
    email: 'mona@company.com',
    phone: '0506789012',
    position: 'أخصائية موارد بشرية',
    department: 'الموارد البشرية',
    joinDate: '2023-01-10',
    salary: 12000,
    status: 'active',
    address: 'الخبر، حي العقيق',
    emergencyContact: '0504321098',
    nationalId: '4455667788',
    bankAccount: 'SA0380000000608010167524',
    bankName: 'البنك الأول',
    contractType: 'full_time',
    education: 'بكالوريوس موارد بشرية',
    skills: ['التوظيف', 'التدريب', 'تطوير الأداء'],
    birthDate: '1995-02-14',
    gender: 'female',
  },
  {
    id: '7',
    name: 'عبدالرحمن صالح الشمري',
    email: 'abdulrahman@company.com',
    phone: '0507890123',
    position: 'مندوب مبيعات',
    department: 'المبيعات',
    joinDate: '2023-04-05',
    salary: 8000,
    status: 'active',
    address: 'الرياض، حي الروضة',
    emergencyContact: '0503210987',
    nationalId: '5566778899',
    bankAccount: 'SA0380000000608010167525',
    bankName: 'البنك السعودي للاستثمار',
    contractType: 'full_time',
    education: 'دبلوم إدارة أعمال',
    skills: ['المبيعات', 'خدمة العملاء', 'التواصل'],
    birthDate: '1997-08-30',
    gender: 'male',
  },
  {
    id: '8',
    name: 'ليلى أحمد الغامدي',
    email: 'laila@company.com',
    phone: '0508901234',
    position: 'مصممة جرافيك',
    department: 'التسويق',
    joinDate: '2023-02-20',
    salary: 11000,
    status: 'active',
    address: 'جدة، حي الروضة',
    emergencyContact: '0502109876',
    nationalId: '6677889900',
    bankAccount: 'SA0380000000608010167526',
    bankName: 'بنك الرياض',
    contractType: 'full_time',
    education: 'بكالوريوس تصميم جرافيك',
    skills: ['Photoshop', 'Illustrator', 'InDesign', 'UI/UX'],
    birthDate: '1994-12-05',
    gender: 'female',
  },
];

const initialDepartments: Department[] = [
  {
    id: '1',
    name: 'الموارد البشرية',
    description: 'إدارة شؤون الموظفين والتوظيف والتدريب وتطوير الأداء',
    manager: 'أحمد محمد العمري',
    managerId: '1',
    employeeCount: 2,
    budget: 500000,
    location: 'الطابق الثالث - المبنى الرئيسي',
    goals: 'تطوير رأس المال البشري وتحسين رضا الموظفين',
    createdAt: '2022-01-01',
  },
  {
    id: '2',
    name: 'تقنية المعلومات',
    description: 'تطوير وصيانة الأنظمة التقنية والبنية التحتية',
    manager: 'سارة عبدالله السالم',
    managerId: '2',
    employeeCount: 2,
    budget: 1200000,
    location: 'الطابق الرابع - المبنى الرئيسي',
    goals: 'التحول الرقمي وتطوير حلول تقنية مبتكرة',
    createdAt: '2022-01-01',
  },
  {
    id: '3',
    name: 'المالية',
    description: 'إدارة الشؤون المالية والمحاسبة والتقارير',
    manager: 'نورة فهد الحربي',
    managerId: '4',
    employeeCount: 1,
    budget: 800000,
    location: 'الطابق الثاني - المبنى الرئيسي',
    goals: 'ضمان الاستقرار المالي والامتثال للمعايير',
    createdAt: '2022-01-01',
  },
  {
    id: '4',
    name: 'المبيعات',
    description: 'إدارة المبيعات وتطوير العملاء والعلاقات التجارية',
    manager: 'فهد محمد القحطاني',
    managerId: '5',
    employeeCount: 2,
    budget: 1500000,
    location: 'الطابق الأول - المبنى الرئيسي',
    goals: 'زيادة الإيرادات وتوسيع قاعدة العملاء',
    createdAt: '2022-01-01',
  },
  {
    id: '5',
    name: 'التسويق',
    description: 'التسويق والإعلام والعلامة التجارية',
    manager: 'ليلى أحمد الغامدي',
    managerId: '8',
    employeeCount: 1,
    budget: 600000,
    location: 'الطابق الأول - المبنى الرئيسي',
    goals: 'بناء علامة تجارية قوية وزيادة الوعي',
    createdAt: '2023-02-01',
  },
];

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'إعداد تقرير الموظفين الشهري',
    description: 'تجميع وتحليل بيانات أداء الموظفين للشهر الحالي وإعداد تقرير شامل للإدارة',
    assignedTo: '1',
    assignedToName: 'أحمد محمد العمري',
    createdBy: '1',
    createdByName: 'أحمد محمد العمري',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    dueDate: '2024-01-31',
    status: 'in_progress',
    priority: 'high',
    department: 'الموارد البشرية',
    tags: ['تقرير', 'شهري', 'أداء'],
    attachments: [],
    comments: [],
    progress: 60,
  },
  {
    id: '2',
    title: 'تطوير نظام إدارة المهام',
    description: 'برمجة وتطوير نظام جديد لإدارة المهام الموظفين مع واجهة مستخدم حديثة',
    assignedTo: '3',
    assignedToName: 'خالد سعد الرشيد',
    createdBy: '2',
    createdByName: 'سارة عبدالله السالم',
    createdAt: '2024-01-05',
    updatedAt: '2024-01-10',
    dueDate: '2024-02-15',
    status: 'in_progress',
    priority: 'urgent',
    department: 'تقنية المعلومات',
    tags: ['تطوير', 'نظام', 'أولوية عالية'],
    attachments: [],
    comments: [
      {
        id: 'c1',
        authorId: '2',
        authorName: 'سارة عبدالله السالم',
        content: 'يرجى إضافة ميزة التنبيهات',
        createdAt: '2024-01-08',
      },
    ],
    progress: 45,
  },
  {
    id: '3',
    title: 'مراجعة الميزانية السنوية',
    description: 'التحقق من توازن الميزانية والمصروفات وإعداد تقرير التباينات',
    assignedTo: '4',
    assignedToName: 'نورة فهد الحربي',
    createdBy: '1',
    createdByName: 'أحمد محمد العمري',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    dueDate: '2024-01-25',
    status: 'pending',
    priority: 'medium',
    department: 'المالية',
    tags: ['ميزانية', 'مالية'],
    attachments: [],
    comments: [],
    progress: 0,
  },
  {
    id: '4',
    title: 'تحديث قاعدة بيانات العملاء',
    description: 'إضافة العملاء الجدد وتحديث بياناتهم في نظام CRM',
    assignedTo: '5',
    assignedToName: 'فهد محمد القحطاني',
    createdBy: '2',
    createdByName: 'سارة عبدالله السالم',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-12',
    dueDate: '2024-01-20',
    status: 'completed',
    priority: 'low',
    department: 'المبيعات',
    tags: ['CRM', 'عملاء'],
    attachments: [],
    comments: [],
    progress: 100,
    completedAt: '2024-01-18',
  },
  {
    id: '5',
    title: 'تصميم هوية بصرية للحملة الجديدة',
    description: 'إنشاء تصاميم البانرات والمنشورات للحملة التسويقية القادمة',
    assignedTo: '8',
    assignedToName: 'ليلى أحمد الغامدي',
    createdBy: '5',
    createdByName: 'فهد محمد القحطاني',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    dueDate: '2024-01-30',
    status: 'in_progress',
    priority: 'high',
    department: 'التسويق',
    tags: ['تصميم', 'حملة تسويقية'],
    attachments: [],
    comments: [],
    progress: 30,
  },
];

const initialAttendance: Attendance[] = [
  {
    id: '1',
    employeeId: '1',
    employeeName: 'أحمد محمد العمري',
    department: 'الموارد البشرية',
    date: new Date().toISOString().split('T')[0],
    checkIn: '07:45',
    checkOut: '17:15',
    status: 'present',
    workHours: 8.5,
    overtime: 0.5,
  },
  {
    id: '2',
    employeeId: '2',
    employeeName: 'سارة عبدالله السالم',
    department: 'تقنية المعلومات',
    date: new Date().toISOString().split('T')[0],
    checkIn: '08:00',
    checkOut: '17:30',
    status: 'present',
    workHours: 9,
    overtime: 1,
  },
  {
    id: '3',
    employeeId: '3',
    employeeName: 'خالد سعد الرشيد',
    department: 'تقنية المعلومات',
    date: new Date().toISOString().split('T')[0],
    checkIn: '09:15',
    checkOut: '18:00',
    status: 'late',
    workHours: 8.75,
    overtime: 0.75,
    notes: 'تأخر بسبب الازدحام',
  },
  {
    id: '4',
    employeeId: '5',
    employeeName: 'فهد محمد القحطاني',
    department: 'المبيعات',
    date: new Date().toISOString().split('T')[0],
    checkIn: '08:30',
    checkOut: '17:00',
    status: 'present',
    workHours: 8,
    overtime: 0,
  },
  {
    id: '5',
    employeeId: '6',
    employeeName: 'منى سالم الدوسري',
    department: 'الموارد البشرية',
    date: new Date().toISOString().split('T')[0],
    checkIn: '07:50',
    checkOut: '16:45',
    status: 'half_day',
    workHours: 7.9,
    overtime: 0,
    notes: 'خروج مبكر لموعد شخصي',
  },
];

const initialLeaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '4',
    employeeName: 'نورة فهد الحربي',
    department: 'المالية',
    leaveType: 'annual',
    startDate: '2024-01-15',
    endDate: '2024-01-25',
    days: 10,
    reason: 'إجازة عائلية - زيارة الأهل',
    status: 'approved',
    requestedAt: '2024-01-01',
    approvedBy: 'أحمد محمد العمري',
    approvedAt: '2024-01-02',
    attachments: [],
  },
  {
    id: '2',
    employeeId: '3',
    employeeName: 'خالد سعد الرشيد',
    department: 'تقنية المعلومات',
    leaveType: 'sick',
    startDate: '2024-01-20',
    endDate: '2024-01-22',
    days: 2,
    reason: 'مرض - وصفة طبية مرفقة',
    status: 'approved',
    requestedAt: '2024-01-18',
    approvedBy: 'سارة عبدالله السالم',
    approvedAt: '2024-01-18',
    attachments: ['medical_report.pdf'],
  },
  {
    id: '3',
    employeeId: '7',
    employeeName: 'عبدالرحمن صالح الشمري',
    department: 'المبيعات',
    leaveType: 'emergency',
    startDate: '2024-01-22',
    endDate: '2024-01-23',
    days: 1,
    reason: 'ظرف عائلي طارئ',
    status: 'pending',
    requestedAt: '2024-01-21',
    attachments: [],
  },
];

const initialPayrolls: Payroll[] = [
  {
    id: '1',
    employeeId: '1',
    employeeName: 'أحمد محمد العمري',
    department: 'الموارد البشرية',
    month: 'يناير',
    year: 2024,
    baseSalary: 25000,
    allowances: [
      { id: 'a1', name: 'بدل سكن', amount: 5000, type: 'housing' },
      { id: 'a2', name: 'بدل مواصلات', amount: 1500, type: 'transportation' },
    ],
    deductions: [
      { id: 'd1', name: 'التأمينات الاجتماعية', amount: 1125, type: 'insurance' },
    ],
    overtime: 500,
    bonus: 2000,
    totalEarnings: 34000,
    totalDeductions: 1125,
    netSalary: 32875,
    status: 'paid',
    paidAt: '2024-01-25',
    paymentMethod: 'تحويل بنكي',
  },
  {
    id: '2',
    employeeId: '2',
    employeeName: 'سارة عبدالله السالم',
    department: 'تقنية المعلومات',
    month: 'يناير',
    year: 2024,
    baseSalary: 22000,
    allowances: [
      { id: 'a3', name: 'بدل سكن', amount: 4000, type: 'housing' },
      { id: 'a4', name: 'بدل مواصلات', amount: 1500, type: 'transportation' },
    ],
    deductions: [
      { id: 'd2', name: 'التأمينات الاجتماعية', amount: 990, type: 'insurance' },
    ],
    overtime: 800,
    bonus: 0,
    totalEarnings: 28300,
    totalDeductions: 990,
    netSalary: 27310,
    status: 'paid',
    paidAt: '2024-01-25',
    paymentMethod: 'تحويل بنكي',
  },
];

const initialJobPostings: JobPosting[] = [
  {
    id: '1',
    title: 'مطور برمجيات Full Stack',
    department: 'تقنية المعلومات',
    location: 'الرياض',
    type: 'full_time',
    description: 'نبحث عن مطور برمجيات Full Stack ذو خبرة للانضمام إلى فريق التقنية',
    requirements: [
      'خبرة 3+ سنوات في تطوير الويب',
      'إتقان React و Node.js',
      'خبرة في قواعد البيانات SQL و NoSQL',
    ],
    responsibilities: [
      'تطوير وصيانة تطبيقات الويب',
      'التعاون مع فريق التصميم',
      'كتابة كود نظيف وقابل للصيانة',
    ],
    salaryMin: 15000,
    salaryMax: 25000,
    benefits: ['تأمين طبي', 'بدل سكن', 'بدل مواصلات', ' bonuses سنوية'],
    status: 'published',
    postedAt: '2024-01-10',
    deadline: '2024-02-10',
    applicants: 12,
  },
  {
    id: '2',
    title: 'أخصائي موارد بشرية',
    department: 'الموارد البشرية',
    location: 'الرياض',
    type: 'full_time',
    description: 'مطلوب أخصائي موارد بشرية للتعامل مع شؤون الموظفين والتوظيف',
    requirements: [
      'بكالوريوس في الموارد البشرية أو ما يعادله',
      'خبرة 2+ سنوات',
      'إجادة اللغة الإنجليزية',
    ],
    responsibilities: [
      'إدارة عملية التوظيف',
      'متابعة شؤون الموظفين',
      'إعداد التقارير الدورية',
    ],
    salaryMin: 10000,
    salaryMax: 15000,
    benefits: ['تأمين طبي', 'بدل مواصلات'],
    status: 'published',
    postedAt: '2024-01-15',
    deadline: '2024-02-15',
    applicants: 8,
  },
];

const initialApplicants: Applicant[] = [
  {
    id: '1',
    jobId: '1',
    jobTitle: 'مطور برمجيات Full Stack',
    name: 'محمد علي الزهراني',
    email: 'mohammed@email.com',
    phone: '0501112233',
    resume: 'cv_mohammed.pdf',
    coverLetter: 'أرغب في الانضمام إلى فريقكم...',
    status: 'interview',
    appliedAt: '2024-01-12',
    rating: 4,
    notes: 'مرشح قوي، خبرة جيدة',
  },
  {
    id: '2',
    jobId: '1',
    jobTitle: 'مطور برمجيات Full Stack',
    name: 'فاطمة سعد الحربي',
    email: 'fatima@email.com',
    phone: '0502223344',
    resume: 'cv_fatima.pdf',
    status: 'screening',
    appliedAt: '2024-01-14',
    rating: 3,
  },
  {
    id: '3',
    jobId: '2',
    jobTitle: 'أخصائي موارد بشرية',
    name: 'عبدالله ناصر الدوسري',
    email: 'abdullah@email.com',
    phone: '0503334455',
    resume: 'cv_abdullah.pdf',
    status: 'new',
    appliedAt: '2024-01-16',
  },
];

const initialDocuments: Document[] = [
  {
    id: '1',
    name: 'عقد عمل - أحمد محمد العمري',
    type: 'contract',
    category: 'عقود العمل',
    employeeId: '1',
    employeeName: 'أحمد محمد العمري',
    fileUrl: '/documents/contract_ahmed.pdf',
    fileSize: 1024 * 1024,
    uploadedBy: 'أحمد محمد العمري',
    uploadedAt: '2022-01-15',
    tags: ['عقد', 'موارد بشرية'],
    isConfidential: true,
  },
  {
    id: '2',
    name: 'السياسات والإجراءات',
    type: 'policy',
    category: 'سياسات الشركة',
    fileUrl: '/documents/policies.pdf',
    fileSize: 2048 * 1024,
    uploadedBy: 'أحمد محمد العمري',
    uploadedAt: '2022-01-01',
    tags: ['سياسات', 'عام'],
    isConfidential: false,
  },
];

const initialTrainings: Training[] = [
  {
    id: '1',
    title: 'أساسيات إدارة المشاريع',
    description: 'دورة شاملة في إدارة المشاريع باستخدام منهجية Agile',
    type: 'workshop',
    category: 'إدارة',
    instructor: 'د. خالد المنيف',
    startDate: '2024-02-01',
    endDate: '2024-02-03',
    duration: 24,
    location: 'قاعة التدريب - الطابق الثاني',
    maxParticipants: 20,
    enrolled: 15,
    status: 'upcoming',
    materials: ['slides.pdf', 'handbook.pdf'],
  },
  {
    id: '2',
    title: 'تطوير المهارات القيادية',
    description: 'برنامج تدريبي للمدراء لتطوير مهارات القيادة والإدارة',
    type: 'seminar',
    category: 'قيادة',
    instructor: 'أ. سارة الفيصل',
    startDate: '2024-01-20',
    endDate: '2024-01-21',
    duration: 16,
    location: 'قاعة الاجتماعات الرئيسية',
    maxParticipants: 15,
    enrolled: 12,
    status: 'ongoing',
    materials: ['leadership_guide.pdf'],
  },
];

const initialNotifications: Notification[] = [
  {
    id: '1',
    title: 'مهمة جديدة معينة إليك',
    message: 'تم إسناد مهمة "تطوير نظام إدارة المهام" إليك',
    type: 'info',
    category: 'task',
    createdAt: new Date().toISOString(),
    read: false,
    link: '/tasks',
  },
  {
    id: '2',
    title: 'طلب إجازة معتمد',
    message: 'تم اعتماد طلب إجازتك السنوية',
    type: 'success',
    category: 'leave',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    read: true,
    link: '/leave',
  },
  {
    id: '3',
    title: 'تذكير: اجتماع فريق',
    message: 'اجتماع فريق الموارد البشرية غداً الساعة 10 صباحاً',
    type: 'warning',
    category: 'general',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    read: false,
  },
];

const initialActivityLogs: ActivityLog[] = [
  {
    id: '1',
    userId: '1',
    userName: 'أحمد محمد العمري',
    action: 'إنشاء',
    entityType: 'employee',
    entityId: '6',
    entityName: 'منى سالم الدوسري',
    details: 'تم إضافة موظف جديد',
    timestamp: '2023-01-10T10:30:00Z',
  },
  {
    id: '2',
    userId: '2',
    userName: 'سارة عبدالله السالم',
    action: 'تحديث',
    entityType: 'task',
    entityId: '2',
    entityName: 'تطوير نظام إدارة المهام',
    details: 'تم تحديث حالة المهمة إلى قيد التنفيذ',
    timestamp: '2024-01-10T14:20:00Z',
  },
];

const initialSettings: CompanySettings = {
  name: 'شركة التقنية المتقدمة',
  address: 'الرياض، المملكة العربية السعودية',
  phone: '0112345678',
  email: 'info@company.com',
  website: 'www.company.com',
  taxNumber: '300123456700003',
  commercialRegister: '1010123456',
  workingHours: {
    start: '08:00',
    end: '17:00',
    workingDays: [0, 1, 2, 3, 4], // Sunday to Thursday
  },
  leavePolicy: {
    annualDays: 21,
    sickDays: 30,
    emergencyDays: 5,
  },
  currency: 'SAR',
  timezone: 'Asia/Riyadh',
  language: 'ar',
};

// Store interface
interface HRStore {
  // Data
  employees: Employee[];
  tasks: Task[];
  departments: Department[];
  attendance: Attendance[];
  leaveRequests: LeaveRequest[];
  payrolls: Payroll[];
  jobPostings: JobPosting[];
  applicants: Applicant[];
  documents: Document[];
  trainings: Training[];
  trainingEnrollments: TrainingEnrollment[];
  notifications: Notification[];
  activityLogs: ActivityLog[];
  settings: CompanySettings;
  currentUser: User | null;
  isDarkMode: boolean;
  sidebarCollapsed: boolean;
  
  // Actions - Employees
  addEmployee: (employee: Omit<Employee, 'id' | 'skills'> & { skills: string }) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  getEmployeeById: (id: string) => Employee | undefined;
  getEmployeesByDepartment: (department: string) => Employee[];
  
  // Actions - Tasks
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'comments' | 'tags' | 'attachments' | 'progress'> & { tags: string }) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addTaskComment: (taskId: string, content: string) => void;
  updateTaskProgress: (taskId: string, progress: number) => void;
  getTasksByEmployee: (employeeId: string) => Task[];
  getTasksByStatus: (status: TaskStatus) => Task[];
  getOverdueTasks: () => Task[];
  
  // Actions - Departments
  addDepartment: (department: Omit<Department, 'id' | 'createdAt' | 'employeeCount'>) => void;
  updateDepartment: (id: string, department: Partial<Department>) => void;
  deleteDepartment: (id: string) => void;
  getDepartmentEmployees: (departmentId: string) => Employee[];
  
  // Actions - Attendance
  addAttendance: (attendance: Omit<Attendance, 'id' | 'workHours' | 'overtime'>) => void;
  updateAttendance: (id: string, attendance: Partial<Attendance>) => void;
  deleteAttendance: (id: string) => void;
  getTodayAttendance: () => Attendance[];
  getAttendanceByEmployee: (employeeId: string) => Attendance[];
  getMonthlyAttendanceStats: (employeeId: string, month: number, year: number) => { present: number; absent: number; late: number };
  
  // Actions - Leave Requests
  addLeaveRequest: (request: Omit<LeaveRequest, 'id' | 'requestedAt' | 'status' | 'attachments'>) => void;
  updateLeaveRequest: (id: string, request: Partial<LeaveRequest>) => void;
  approveLeaveRequest: (id: string, approvedBy: string) => void;
  rejectLeaveRequest: (id: string, reason?: string) => void;
  getEmployeeLeaveBalance: (employeeId: string) => { annual: number; sick: number; emergency: number };
  
  // Actions - Payroll
  addPayroll: (payroll: Omit<Payroll, 'id' | 'totalEarnings' | 'totalDeductions' | 'netSalary'>) => void;
  updatePayroll: (id: string, payroll: Partial<Payroll>) => void;
  deletePayroll: (id: string) => void;
  processPayroll: (id: string) => void;
  payPayroll: (id: string, paymentMethod: string) => void;
  getEmployeePayrolls: (employeeId: string) => Payroll[];
  
  // Actions - Recruitment
  addJobPosting: (job: Omit<JobPosting, 'id' | 'postedAt' | 'applicants'>) => void;
  updateJobPosting: (id: string, job: Partial<JobPosting>) => void;
  deleteJobPosting: (id: string) => void;
  closeJobPosting: (id: string) => void;
  addApplicant: (applicant: Omit<Applicant, 'id' | 'appliedAt'>) => void;
  updateApplicant: (id: string, applicant: Partial<Applicant>) => void;
  deleteApplicant: (id: string) => void;
  hireApplicant: (applicantId: string) => void;
  
  // Actions - Documents
  addDocument: (document: Omit<Document, 'id' | 'uploadedAt'>) => void;
  updateDocument: (id: string, document: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  getDocumentsByEmployee: (employeeId: string) => Document[];
  getDocumentsByType: (type: Document['type']) => Document[];
  
  // Actions - Training
  addTraining: (training: Omit<Training, 'id' | 'enrolled'>) => void;
  updateTraining: (id: string, training: Partial<Training>) => void;
  deleteTraining: (id: string) => void;
  enrollInTraining: (trainingId: string, employeeId: string) => void;
  updateTrainingProgress: (enrollmentId: string, progress: number) => void;
  completeTraining: (enrollmentId: string) => void;
  
  // Actions - Notifications
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearNotifications: () => void;
  
  // Actions - Activity Logs
  addActivityLog: (log: Omit<ActivityLog, 'id' | 'timestamp'>) => void;
  clearActivityLogs: () => void;
  
  // Actions - Settings
  updateSettings: (settings: Partial<CompanySettings>) => void;
  
  // Actions - Theme & UI
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;
  toggleSidebar: () => void;
  
  // Getters
  getDashboardStats: () => DashboardStats;
  getUnreadNotificationsCount: () => number;
  getRecentActivity: (limit?: number) => ActivityLog[];
}

export const useHRStore = create<HRStore>()(
  persist(
    (set, get) => ({
      // Initial state
      employees: initialEmployees,
      tasks: initialTasks,
      departments: initialDepartments,
      attendance: initialAttendance,
      leaveRequests: initialLeaveRequests,
      payrolls: initialPayrolls,
      jobPostings: initialJobPostings,
      applicants: initialApplicants,
      documents: initialDocuments,
      trainings: initialTrainings,
      trainingEnrollments: [],
      notifications: initialNotifications,
      activityLogs: initialActivityLogs,
      settings: initialSettings,
      currentUser: {
        id: '1',
        employeeId: '1',
        name: 'أحمد محمد العمري',
        email: 'ahmed@company.com',
        role: 'super_admin',
        permissions: ['*'],
        lastLogin: new Date().toISOString(),
        isActive: true,
        createdAt: '2022-01-15',
      },
      isDarkMode: false,
      sidebarCollapsed: false,

      // Employee actions
      addEmployee: (employee) => {
        const newEmployee = { 
          ...employee, 
          id: generateId(),
          skills: employee.skills ? employee.skills.split(',').map(s => s.trim()) : [],
        };
        set((state) => ({
          employees: [...state.employees, newEmployee as Employee],
        }));
        get().addActivityLog({
          userId: get().currentUser?.id || '',
          userName: get().currentUser?.name || '',
          action: 'إنشاء',
          entityType: 'employee',
          entityId: newEmployee.id,
          entityName: newEmployee.name,
          details: 'تم إضافة موظف جديد',
        });
      },

      updateEmployee: (id, employee) => {
        set((state) => ({
          employees: state.employees.map((e) =>
            e.id === id ? { ...e, ...employee } : e
          ),
        }));
      },

      deleteEmployee: (id) => {
        set((state) => ({
          employees: state.employees.filter((e) => e.id !== id),
        }));
      },

      getEmployeeById: (id) => {
        return get().employees.find((e) => e.id === id);
      },

      getEmployeesByDepartment: (department) => {
        return get().employees.filter((e) => e.department === department);
      },

      // Task actions
      addTask: (task) => {
        const newTask = {
          ...task,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          comments: [],
          tags: task.tags ? task.tags.split(',').map(s => s.trim()) : [],
          attachments: [],
          progress: 0,
        };
        set((state) => ({
          tasks: [...state.tasks, newTask as Task],
        }));
        get().addNotification({
          title: 'مهمة جديدة',
          message: `تم إسناد مهمة "${task.title}" إليك`,
          type: 'info',
          category: 'task',
          read: false,
          link: '/tasks',
        });
      },

      updateTask: (id, task) => {
        set((state) => ({
          tasks: state.tasks.map((t) => 
            t.id === id ? { ...t, ...task, updatedAt: new Date().toISOString() } : t
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        }));
      },

      addTaskComment: (taskId, content) => {
        const comment: TaskComment = {
          id: generateId(),
          authorId: get().currentUser?.id || '',
          authorName: get().currentUser?.name || '',
          content,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId 
              ? { ...t, comments: [...t.comments, comment], updatedAt: new Date().toISOString() }
              : t
          ),
        }));
      },

      updateTaskProgress: (taskId, progress) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId 
              ? { 
                  ...t, 
                  progress,
                  status: progress === 100 ? 'completed' : progress > 0 ? 'in_progress' : 'pending',
                  completedAt: progress === 100 ? new Date().toISOString() : t.completedAt,
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      getTasksByEmployee: (employeeId) => {
        return get().tasks.filter((t) => t.assignedTo === employeeId);
      },

      getTasksByStatus: (status) => {
        return get().tasks.filter((t) => t.status === status);
      },

      getOverdueTasks: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().tasks.filter((t) => t.dueDate < today && t.status !== 'completed');
      },

      // Department actions
      addDepartment: (department) => {
        const newDepartment = { 
          ...department, 
          id: generateId(),
          createdAt: new Date().toISOString(),
          employeeCount: 0,
        };
        set((state) => ({
          departments: [...state.departments, newDepartment as Department],
        }));
      },

      updateDepartment: (id, department) => {
        set((state) => ({
          departments: state.departments.map((d) =>
            d.id === id ? { ...d, ...department } : d
          ),
        }));
      },

      deleteDepartment: (id) => {
        set((state) => ({
          departments: state.departments.filter((d) => d.id !== id),
        }));
      },

      getDepartmentEmployees: (departmentId) => {
        const dept = get().departments.find((d) => d.id === departmentId);
        if (!dept) return [];
        return get().employees.filter((e) => e.department === dept.name);
      },

      // Attendance actions
      addAttendance: (attendance) => {
        const checkIn = new Date(`2000-01-01T${attendance.checkIn}`);
        const checkOut = new Date(`2000-01-01T${attendance.checkOut}`);
        const workHours = (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60);
        const overtime = Math.max(0, workHours - 8);
        
        const newAttendance = { 
          ...attendance, 
          id: generateId(),
          workHours: Math.round(workHours * 100) / 100,
          overtime: Math.round(overtime * 100) / 100,
        };
        set((state) => ({
          attendance: [...state.attendance, newAttendance as Attendance],
        }));
      },

      updateAttendance: (id, attendance) => {
        set((state) => ({
          attendance: state.attendance.map((a) =>
            a.id === id ? { ...a, ...attendance } : a
          ),
        }));
      },

      deleteAttendance: (id) => {
        set((state) => ({
          attendance: state.attendance.filter((a) => a.id !== id),
        }));
      },

      getTodayAttendance: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().attendance.filter((a) => a.date === today);
      },

      getAttendanceByEmployee: (employeeId) => {
        return get().attendance.filter((a) => a.employeeId === employeeId);
      },

      getMonthlyAttendanceStats: (employeeId, month, year) => {
        const records = get().attendance.filter((a) => {
          const date = new Date(a.date);
          return a.employeeId === employeeId && date.getMonth() === month && date.getFullYear() === year;
        });
        return {
          present: records.filter((r) => r.status === 'present').length,
          absent: records.filter((r) => r.status === 'absent').length,
          late: records.filter((r) => r.status === 'late').length,
        };
      },

      // Leave request actions
      addLeaveRequest: (request) => {
        const newRequest = {
          ...request,
          id: generateId(),
          requestedAt: new Date().toISOString(),
          status: 'pending' as LeaveStatus,
          attachments: [],
        };
        set((state) => ({
          leaveRequests: [...state.leaveRequests, newRequest as LeaveRequest],
        }));
      },

      updateLeaveRequest: (id, request) => {
        set((state) => ({
          leaveRequests: state.leaveRequests.map((r) =>
            r.id === id ? { ...r, ...request } : r
          ),
        }));
      },

      approveLeaveRequest: (id, approvedBy) => {
        set((state) => ({
          leaveRequests: state.leaveRequests.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status: 'approved' as LeaveStatus,
                  approvedBy,
                  approvedAt: new Date().toISOString(),
                }
              : r
          ),
        }));
      },

      rejectLeaveRequest: (id, reason) => {
        set((state) => ({
          leaveRequests: state.leaveRequests.map((r) =>
            r.id === id ? { ...r, status: 'rejected' as LeaveStatus, rejectionReason: reason } : r
          ),
        }));
      },

      getEmployeeLeaveBalance: (employeeId) => {
        const settings = get().settings.leavePolicy;
        const used = get().leaveRequests.filter(
          (r) => r.employeeId === employeeId && r.status === 'approved' && new Date(r.startDate).getFullYear() === new Date().getFullYear()
        );
        return {
          annual: settings.annualDays - used.filter((r) => r.leaveType === 'annual').reduce((sum, r) => sum + r.days, 0),
          sick: settings.sickDays - used.filter((r) => r.leaveType === 'sick').reduce((sum, r) => sum + r.days, 0),
          emergency: settings.emergencyDays - used.filter((r) => r.leaveType === 'emergency').reduce((sum, r) => sum + r.days, 0),
        };
      },

      // Payroll actions
      addPayroll: (payroll) => {
        const totalEarnings = payroll.baseSalary + 
          payroll.allowances.reduce((sum, a) => sum + a.amount, 0) + 
          payroll.overtime + 
          payroll.bonus;
        const totalDeductions = payroll.deductions.reduce((sum, d) => sum + d.amount, 0);
        const netSalary = totalEarnings - totalDeductions;
        
        const newPayroll = {
          ...payroll,
          id: generateId(),
          totalEarnings,
          totalDeductions,
          netSalary,
        };
        set((state) => ({
          payrolls: [...state.payrolls, newPayroll as Payroll],
        }));
      },

      updatePayroll: (id, payroll) => {
        set((state) => ({
          payrolls: state.payrolls.map((p) =>
            p.id === id ? { ...p, ...payroll } : p
          ),
        }));
      },

      deletePayroll: (id) => {
        set((state) => ({
          payrolls: state.payrolls.filter((p) => p.id !== id),
        }));
      },

      processPayroll: (id) => {
        set((state) => ({
          payrolls: state.payrolls.map((p) =>
            p.id === id ? { ...p, status: 'processed' as const } : p
          ),
        }));
      },

      payPayroll: (id, paymentMethod) => {
        set((state) => ({
          payrolls: state.payrolls.map((p) =>
            p.id === id ? { 
              ...p, 
              status: 'paid' as const, 
              paidAt: new Date().toISOString(),
              paymentMethod,
            } : p
          ),
        }));
      },

      getEmployeePayrolls: (employeeId) => {
        return get().payrolls.filter((p) => p.employeeId === employeeId);
      },

      // Recruitment actions
      addJobPosting: (job) => {
        const newJob = {
          ...job,
          id: generateId(),
          postedAt: new Date().toISOString(),
          applicants: 0,
        };
        set((state) => ({
          jobPostings: [...state.jobPostings, newJob as JobPosting],
        }));
      },

      updateJobPosting: (id, job) => {
        set((state) => ({
          jobPostings: state.jobPostings.map((j) =>
            j.id === id ? { ...j, ...job } : j
          ),
        }));
      },

      deleteJobPosting: (id) => {
        set((state) => ({
          jobPostings: state.jobPostings.filter((j) => j.id !== id),
        }));
      },

      closeJobPosting: (id) => {
        set((state) => ({
          jobPostings: state.jobPostings.map((j) =>
            j.id === id ? { ...j, status: 'closed' as const } : j
          ),
        }));
      },

      addApplicant: (applicant) => {
        const newApplicant = {
          ...applicant,
          id: generateId(),
          appliedAt: new Date().toISOString(),
        };
        set((state) => ({
          applicants: [...state.applicants, newApplicant as Applicant],
          jobPostings: state.jobPostings.map((j) =>
            j.id === applicant.jobId ? { ...j, applicants: j.applicants + 1 } : j
          ),
        }));
      },

      updateApplicant: (id, applicant) => {
        set((state) => ({
          applicants: state.applicants.map((a) =>
            a.id === id ? { ...a, ...applicant } : a
          ),
        }));
      },

      deleteApplicant: (id) => {
        const applicant = get().applicants.find((a) => a.id === id);
        set((state) => ({
          applicants: state.applicants.filter((a) => a.id !== id),
          jobPostings: state.jobPostings.map((j) =>
            j.id === applicant?.jobId ? { ...j, applicants: Math.max(0, j.applicants - 1) } : j
          ),
        }));
      },

      hireApplicant: (applicantId) => {
        const applicant = get().applicants.find((a) => a.id === applicantId);
        if (applicant) {
          // Create employee from applicant
          get().addEmployee({
            name: applicant.name,
            email: applicant.email,
            phone: applicant.phone,
            position: applicant.jobTitle,
            department: get().jobPostings.find((j) => j.id === applicant.jobId)?.department || '',
            salary: get().jobPostings.find((j) => j.id === applicant.jobId)?.salaryMin || 5000,
            status: 'active',
            contractType: 'full_time',
            skills: '',
            gender: 'male',
            joinDate: new Date().toISOString().split('T')[0],
          });
          set((state) => ({
            applicants: state.applicants.map((a) =>
              a.id === applicantId ? { ...a, status: 'hired' as const } : a
            ),
            jobPostings: state.jobPostings.map((j) =>
              j.id === applicant.jobId ? { ...j, status: 'filled' as const } : j
            ),
          }));
        }
      },

      // Document actions
      addDocument: (document) => {
        const newDocument = {
          ...document,
          id: generateId(),
          uploadedAt: new Date().toISOString(),
        };
        set((state) => ({
          documents: [...state.documents, newDocument as Document],
        }));
      },

      updateDocument: (id, document) => {
        set((state) => ({
          documents: state.documents.map((d) =>
            d.id === id ? { ...d, ...document } : d
          ),
        }));
      },

      deleteDocument: (id) => {
        set((state) => ({
          documents: state.documents.filter((d) => d.id !== id),
        }));
      },

      getDocumentsByEmployee: (employeeId) => {
        return get().documents.filter((d) => d.employeeId === employeeId);
      },

      getDocumentsByType: (type) => {
        return get().documents.filter((d) => d.type === type);
      },

      // Training actions
      addTraining: (training) => {
        const newTraining = {
          ...training,
          id: generateId(),
          enrolled: 0,
        };
        set((state) => ({
          trainings: [...state.trainings, newTraining as Training],
        }));
      },

      updateTraining: (id, training) => {
        set((state) => ({
          trainings: state.trainings.map((t) =>
            t.id === id ? { ...t, ...training } : t
          ),
        }));
      },

      deleteTraining: (id) => {
        set((state) => ({
          trainings: state.trainings.filter((t) => t.id !== id),
        }));
      },

      enrollInTraining: (trainingId, employeeId) => {
        const enrollment: TrainingEnrollment = {
          id: generateId(),
          trainingId,
          trainingTitle: get().trainings.find((t) => t.id === trainingId)?.title || '',
          employeeId,
          employeeName: get().employees.find((e) => e.id === employeeId)?.name || '',
          enrolledAt: new Date().toISOString(),
          status: 'enrolled',
          progress: 0,
        };
        set((state) => ({
          trainingEnrollments: [...state.trainingEnrollments, enrollment],
          trainings: state.trainings.map((t) =>
            t.id === trainingId ? { ...t, enrolled: t.enrolled + 1 } : t
          ),
        }));
      },

      updateTrainingProgress: (enrollmentId, progress) => {
        set((state) => ({
          trainingEnrollments: state.trainingEnrollments.map((e) =>
            e.id === enrollmentId ? { ...e, progress, status: progress === 100 ? 'completed' : 'in_progress' } : e
          ),
        }));
      },

      completeTraining: (enrollmentId) => {
        set((state) => ({
          trainingEnrollments: state.trainingEnrollments.map((e) =>
            e.id === enrollmentId ? { ...e, status: 'completed', progress: 100 } : e
          ),
        }));
      },

      // Notification actions
      addNotification: (notification) => {
        const newNotification = {
          ...notification,
          id: generateId(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          notifications: [newNotification, ...state.notifications],
        }));
      },

      markNotificationAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }));
      },

      markAllNotificationsAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        }));
      },

      clearNotifications: () => {
        set({ notifications: [] });
      },

      // Activity log actions
      addActivityLog: (log) => {
        const newLog = {
          ...log,
          id: generateId(),
          timestamp: new Date().toISOString(),
        };
        set((state) => ({
          activityLogs: [newLog, ...state.activityLogs],
        }));
      },

      clearActivityLogs: () => {
        set({ activityLogs: [] });
      },

      // Settings actions
      updateSettings: (settings) => {
        set((state) => ({
          settings: { ...state.settings, ...settings },
        }));
      },

      // Theme actions
      toggleDarkMode: () => {
        set((state) => ({ isDarkMode: !state.isDarkMode }));
      },

      setDarkMode: (value) => {
        set({ isDarkMode: value });
      },

      toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
      },

      // Getters
      getDashboardStats: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const activeEmployees = state.employees.filter((e) => e.status === 'active').length;
        const newHires = state.employees.filter((e) => {
          const joinDate = new Date(e.joinDate);
          return joinDate.getMonth() === currentMonth && joinDate.getFullYear() === currentYear;
        }).length;
        const terminated = state.employees.filter((e) => e.status === 'terminated').length;
        
        const todayAttendance = state.attendance.filter(
          (a) => a.date === today && (a.status === 'present' || a.status === 'late')
        ).length;
        const absentToday = state.attendance.filter((a) => a.date === today && a.status === 'absent').length;
        
        const pendingTasks = state.tasks.filter((t) => t.status === 'pending').length;
        const completedTasks = state.tasks.filter((t) => t.status === 'completed').length;
        const overdueTasks = state.getOverdueTasks().length;
        
        const pendingLeaves = state.leaveRequests.filter((l) => l.status === 'pending').length;
        const approvedLeaves = state.leaveRequests.filter((l) => l.status === 'approved').length;
        
        const monthlySalary = state.employees
          .filter((e) => e.status === 'active')
          .reduce((sum, e) => sum + e.salary, 0);
        
        const totalPayroll = state.payrolls
          .filter((p) => p.month === new Date().toLocaleString('ar-SA', { month: 'long' }) && p.year === currentYear)
          .reduce((sum, p) => sum + p.netSalary, 0);
        
        const openPositions = state.jobPostings.filter((j) => j.status === 'published').length;
        const totalApplicants = state.applicants.length;
        
        const upcomingTrainings = state.trainings.filter((t) => t.status === 'upcoming').length;

        return {
          totalEmployees: state.employees.length,
          activeEmployees,
          newHiresThisMonth: newHires,
          terminatedThisMonth: terminated,
          totalDepartments: state.departments.length,
          pendingTasks,
          completedTasks,
          overdueTasks,
          todayAttendance,
          absentToday,
          pendingLeaves,
          approvedLeaves,
          monthlySalary,
          totalPayroll,
          openPositions,
          totalApplicants,
          upcomingTrainings,
        };
      },

      getUnreadNotificationsCount: () => {
        return get().notifications.filter((n) => !n.read).length;
      },

      getRecentActivity: (limit = 10) => {
        return get().activityLogs.slice(0, limit);
      },
    }),
    {
      name: 'hr-storage-v2',
    }
  )
);
