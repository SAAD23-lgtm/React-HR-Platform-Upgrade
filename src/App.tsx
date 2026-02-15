import { useState, useEffect } from 'react';
import { useHRStore } from '@/store';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { EmployeesList } from '@/components/employees/EmployeesList';
import { TasksList } from '@/components/tasks/TasksList';
import { DepartmentsList } from '@/components/departments/DepartmentsList';
import { AttendanceList } from '@/components/attendance/AttendanceList';
import { LeaveRequestsList } from '@/components/leave/LeaveRequestsList';
import { PayrollList } from '@/components/payroll/PayrollList';
import { RecruitmentList } from '@/components/recruitment/RecruitmentList';
import { DocumentsList } from '@/components/documents/DocumentsList';
import { TrainingList } from '@/components/training/TrainingList';
import { ReportsDashboard } from '@/components/reports/ReportsDashboard';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  Building2,
  Clock,
  Calendar,
  Bell,
  Moon,
  Sun,
  Menu,
  LogOut,
  Settings,
  User,
  DollarSign,
  Briefcase,
  FileText,
  GraduationCap,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Search,
  HelpCircle,
  X,
} from 'lucide-react';
import './App.css';

type ViewType = 'dashboard' | 'employees' | 'tasks' | 'departments' | 'attendance' | 
                'leave' | 'payroll' | 'recruitment' | 'documents' | 'training' | 'reports';

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'employees', label: 'الموظفين', icon: Users },
  { id: 'tasks', label: 'المهام', icon: CheckSquare },
  { id: 'departments', label: 'الأقسام', icon: Building2 },
  { id: 'attendance', label: 'الحضور', icon: Clock },
  { id: 'leave', label: 'الإجازات', icon: Calendar },
  { id: 'payroll', label: 'الرواتب', icon: DollarSign },
  { id: 'recruitment', label: 'التوظيف', icon: Briefcase },
  { id: 'training', label: 'التدريب', icon: GraduationCap },
  { id: 'documents', label: 'المستندات', icon: FileText },
  { id: 'reports', label: 'التقارير', icon: BarChart3 },
];

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  const {
    isDarkMode,
    sidebarCollapsed,
    toggleDarkMode,
    toggleSidebar,
    currentUser,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    getUnreadNotificationsCount,
    getDashboardStats,
  } = useHRStore();

  const unreadCount = getUnreadNotificationsCount();
  const stats = getDashboardStats();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return <EmployeesList />;
      case 'tasks':
        return <TasksList />;
      case 'departments':
        return <DepartmentsList />;
      case 'attendance':
        return <AttendanceList />;
      case 'leave':
        return <LeaveRequestsList />;
      case 'payroll':
        return <PayrollList />;
      case 'recruitment':
        return <RecruitmentList />;
      case 'documents':
        return <DocumentsList />;
      case 'training':
        return <TrainingList />;
      case 'reports':
        return <ReportsDashboard />;
      default:
        return <Dashboard />;
    }
  };

  const getViewTitle = () => {
    const item = navItems.find((item) => item.id === currentView);
    return item?.label || 'لوحة التحكم';
  };

  const getNavBadge = (id: ViewType) => {
    switch (id) {
      case 'tasks':
        return stats.pendingTasks > 0 ? stats.pendingTasks : undefined;
      case 'leave':
        return stats.pendingLeaves > 0 ? stats.pendingLeaves : undefined;
      case 'recruitment':
        return stats.openPositions > 0 ? stats.openPositions : undefined;
      default:
        return undefined;
    }
  };

  return (
    <TooltipProvider>
      <div dir="rtl" className="min-h-screen bg-background">
        {/* Sidebar - Desktop */}
        <aside 
          className={`fixed right-0 top-0 z-40 hidden h-screen border-l bg-card/95 backdrop-blur-sm transition-all duration-300 ease-in-out lg:block ${
            sidebarCollapsed ? 'w-20' : 'w-72'
          }`}
        >
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 items-center justify-between border-b px-4">
              {!sidebarCollapsed ? (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/20">
                    <Users className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h1 className="text-sm font-bold arabic-heading">نظام الموارد البشرية</h1>
                    <p className="text-xs text-muted-foreground">HR Pro</p>
                  </div>
                </div>
              ) : (
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/20">
                  <Users className="h-5 w-5 text-primary-foreground" />
                </div>
              )}
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 hover:bg-muted"
                onClick={toggleSidebar}
              >
                {sidebarCollapsed ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </div>

            {/* Navigation */}
            <ScrollArea className="flex-1 py-4">
              <nav className="space-y-1 px-3">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const badge = getNavBadge(item.id);
                  const isActive = currentView === item.id;
                  return (
                    <Tooltip key={item.id} delayDuration={0}>
                      <TooltipTrigger asChild>
                        <button
                          onClick={() => setCurrentView(item.id)}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-right transition-all duration-200 ${
                            isActive
                              ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                          } ${sidebarCollapsed ? 'justify-center' : ''}`}
                        >
                          <Icon className={`h-5 w-5 flex-shrink-0 ${isActive ? '' : 'opacity-70'}`} />
                          {!sidebarCollapsed && (
                            <>
                              <span className="flex-1 text-sm font-medium arabic-text">{item.label}</span>
                              {badge && (
                                <Badge 
                                  variant={isActive ? "secondary" : "default"} 
                                  className="h-5 min-w-5 px-1.5 text-xs font-semibold"
                                >
                                  {badge}
                                </Badge>
                              )}
                            </>
                          )}
                        </button>
                      </TooltipTrigger>
                      {sidebarCollapsed && (
                        <TooltipContent side="left" className="flex items-center gap-2">
                          <span className="arabic-text">{item.label}</span>
                          {badge && <Badge className="h-4 min-w-4 px-1 text-xs">{badge}</Badge>}
                        </TooltipContent>
                      )}
                    </Tooltip>
                  );
                })}
              </nav>
            </ScrollArea>

            {/* User Info */}
            <div className="border-t p-4">
              {!sidebarCollapsed ? (
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-sm font-bold">
                      {currentUser?.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-sm font-semibold arabic-text">{currentUser?.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {currentUser?.role === 'super_admin' ? 'مدير النظام' : currentUser?.position}
                    </p>
                  </div>
                </div>
              ) : (
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <div className="flex justify-center">
                      <Avatar className="h-10 w-10 border-2 border-primary/20 cursor-pointer">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-sm font-bold">
                          {currentUser?.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p className="arabic-text font-semibold">{currentUser?.name}</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>
        </aside>

        {/* Mobile Header */}
        <header className={`fixed right-0 top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-card/80 backdrop-blur-md px-4 lg:left-0 lg:w-auto transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pr-20' : 'lg:pr-72'
        }`}>
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <SheetHeader className="border-b p-4">
                  <SheetTitle className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/20">
                      <Users className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold arabic-heading">نظام الموارد البشرية</h1>
                      <p className="text-xs text-muted-foreground">HR Pro</p>
                    </div>
                  </SheetTitle>
                </SheetHeader>
                <ScrollArea className="h-[calc(100vh-80px)]">
                  <nav className="p-4 space-y-1">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const badge = getNavBadge(item.id);
                      const isActive = currentView === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setCurrentView(item.id);
                            setIsMobileMenuOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-right transition-all duration-200 ${
                            isActive
                              ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                          }`}
                        >
                          <Icon className={`h-5 w-5 ${isActive ? '' : 'opacity-70'}`} />
                          <span className="flex-1 font-medium arabic-text">{item.label}</span>
                          {badge && (
                            <Badge 
                              variant={isActive ? "secondary" : "default"} 
                              className="h-5 min-w-5 px-1.5 text-xs font-semibold"
                            >
                              {badge}
                            </Badge>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </ScrollArea>
              </SheetContent>
            </Sheet>

            <h2 className="text-lg font-semibold arabic-heading lg:hidden">{getViewTitle()}</h2>
          </div>

          <div className="flex items-center gap-1">
            {/* Dark Mode Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 hover:bg-muted"
              onClick={toggleDarkMode}
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* Notifications */}
            <Sheet open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-9 w-9 hover:bg-muted">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -left-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground animate-pulse">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-96">
                <SheetHeader className="border-b pb-4">
                  <SheetTitle className="flex items-center justify-between arabic-heading">
                    <span className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      الإشعارات
                    </span>
                    {unreadCount > 0 && (
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="font-semibold">{unreadCount} جديد</Badge>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={markAllNotificationsAsRead}
                          className="h-8 text-xs arabic-text"
                        >
                          تحديد الكل
                        </Button>
                      </div>
                    )}
                  </SheetTitle>
                </SheetHeader>
                <ScrollArea className="h-[calc(100vh-100px)] mt-4">
                  <div className="space-y-2 p-2">
                    {notifications.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                        <Bell className="h-12 w-12 mb-4 opacity-20" />
                        <p className="arabic-text">لا توجد إشعارات</p>
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`rounded-xl border p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                            notification.read ? 'bg-muted/30' : 'bg-primary/5 border-primary/20'
                          }`}
                          onClick={() => {
                            markNotificationAsRead(notification.id);
                            if (notification.link) {
                              const view = notification.link.replace('/', '') as ViewType;
                              if (navItems.some(item => item.id === view)) {
                                setCurrentView(view);
                              }
                            }
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`mt-1 h-2.5 w-2.5 rounded-full flex-shrink-0 ${
                              notification.read ? 'bg-muted-foreground/30' : 'bg-primary animate-pulse'
                            }`} />
                            <div className="flex-1">
                              <p className="font-semibold text-sm arabic-text">{notification.title}</p>
                              <p className="text-sm text-muted-foreground mt-1 arabic-text leading-relaxed">
                                {notification.message}
                              </p>
                              <p className="mt-2 text-xs text-muted-foreground/70">
                                {new Date(notification.createdAt).toLocaleDateString('ar-SA', {
                                  weekday: 'long',
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0 hover:bg-muted">
                  <Avatar className="h-9 w-9 border-2 border-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-xs font-bold">
                      {currentUser?.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal p-3">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-bold arabic-text">{currentUser?.name}</p>
                    <p className="text-xs text-muted-foreground">{currentUser?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="arabic-text cursor-pointer">
                  <User className="ml-2 h-4 w-4" />
                  الملف الشخصي
                </DropdownMenuItem>
                <DropdownMenuItem className="arabic-text cursor-pointer">
                  <Settings className="ml-2 h-4 w-4" />
                  الإعدادات
                </DropdownMenuItem>
                <DropdownMenuItem className="arabic-text cursor-pointer">
                  <HelpCircle className="ml-2 h-4 w-4" />
                  المساعدة
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive arabic-text cursor-pointer">
                  <LogOut className="ml-2 h-4 w-4" />
                  تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content */}
        <main className={`pt-16 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pr-20' : 'lg:pr-72'
        }`}>
          <div className="p-4 lg:p-8">
            {/* Page Title - Desktop */}
            <div className="mb-8 hidden items-center justify-between lg:flex">
              <div>
                <h1 className="text-2xl font-bold arabic-heading">{getViewTitle()}</h1>
                <p className="text-sm text-muted-foreground mt-1 arabic-text">
                  {new Date().toLocaleDateString('ar-SA', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="arabic-text">النظام يعمل بشكل طبيعي</span>
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="animate-fade-in">{renderView()}</div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}

export default App;
