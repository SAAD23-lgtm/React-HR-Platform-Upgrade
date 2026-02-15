import { useState } from 'react';
import { useHRStore } from '@/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Users,
  CheckSquare,
  Building2,
  Clock,
  Calendar,
  TrendingUp,
  TrendingDown,
  DollarSign,
  UserCheck,
  Briefcase,
  GraduationCap,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Target,
  Activity,
  MoreHorizontal,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export function Dashboard() {
  const {
    getDashboardStats,
    employees,
    tasks,
    leaveRequests,
    attendance,
    departments,
    trainings,
    activityLogs,
    currentUser,
  } = useHRStore();

  const stats = getDashboardStats();
  const [timeRange, setTimeRange] = useState('week');

  // Task status data for pie chart
  const taskStatusData = [
    { name: 'معلقة', value: tasks.filter((t) => t.status === 'pending').length, color: '#f59e0b' },
    { name: 'قيد التنفيذ', value: tasks.filter((t) => t.status === 'in_progress').length, color: '#3b82f6' },
    { name: 'مكتملة', value: tasks.filter((t) => t.status === 'completed').length, color: '#10b981' },
    { name: 'متأخرة', value: tasks.filter((t) => new Date(t.dueDate) < new Date() && t.status !== 'completed').length, color: '#ef4444' },
  ];

  // Department employee count
  const departmentData = departments.map((dept) => ({
    name: dept.name.length > 12 ? dept.name.substring(0, 12) + '...' : dept.name,
    fullName: dept.name,
    employees: employees.filter(e => e.department === dept.name && e.status === 'active').length,
    budget: dept.budget / 1000,
  }));

  // Attendance trend (last 7 days)
  const attendanceTrend = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split('T')[0];
    const dayAttendance = attendance.filter((a) => a.date === dateStr);
    return {
      day: date.toLocaleDateString('ar-SA', { weekday: 'short' }),
      present: dayAttendance.filter(a => a.status === 'present').length,
      absent: dayAttendance.filter(a => a.status === 'absent').length,
      late: dayAttendance.filter(a => a.status === 'late').length,
    };
  });

  // Recent tasks
  const recentTasks = tasks
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  // Pending leave requests
  const pendingLeaves = leaveRequests
    .filter((l) => l.status === 'pending')
    .slice(0, 5);

  // Today's attendance
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter((a) => a.date === today);

  // Recent activity
  const recentActivity = activityLogs.slice(0, 10);

  // Upcoming trainings
  const upcomingTrainings = trainings
    .filter((t) => t.status === 'upcoming')
    .slice(0, 3);

  const statCards = [
    {
      title: 'إجمالي الموظفين',
      value: stats.totalEmployees,
      subValue: `${stats.activeEmployees} نشط`,
      icon: Users,
      trend: '+5%',
      trendUp: true,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    },
    {
      title: 'المهام المعلقة',
      value: stats.pendingTasks,
      subValue: `${stats.overdueTasks} متأخرة`,
      icon: CheckSquare,
      trend: '-3%',
      trendUp: true,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    },
    {
      title: 'الحضور اليوم',
      value: `${Math.round((stats.todayAttendance / Math.max(stats.totalEmployees, 1)) * 100)}%`,
      subValue: `${stats.todayAttendance} حاضر`,
      icon: UserCheck,
      trend: '+2%',
      trendUp: true,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    },
    {
      title: 'طلبات الإجازة',
      value: stats.pendingLeaves,
      subValue: 'معلقة',
      icon: Calendar,
      trend: null,
      trendUp: null,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-950/30',
    },
    {
      title: 'الوظائف الشاغرة',
      value: stats.openPositions,
      subValue: `${stats.totalApplicants} متقدم`,
      icon: Briefcase,
      trend: '+2',
      trendUp: true,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    },
    {
      title: 'إجمالي الرواتب',
      value: `${(stats.monthlySalary / 1000).toFixed(0)}K`,
      subValue: 'ريال/شهر',
      icon: DollarSign,
      trend: '+8%',
      trendUp: true,
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-50 dark:bg-rose-950/30',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground border-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        <CardContent className="relative p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-2 arabic-heading">
                أهلاً بعودتك، {currentUser?.name.split(' ')[0]}! 👋
              </h2>
              <p className="text-primary-foreground/80 text-sm lg:text-base arabic-text leading-relaxed">
                لديك {stats.pendingTasks} مهام معلقة و {stats.pendingLeaves} طلب إجازة بانتظار الموافقة
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Button variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-0 arabic-text">
                <Plus className="ml-2 h-4 w-4" />
                مهمة جديدة
              </Button>
              <Button variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-0 arabic-text">
                <Activity className="ml-2 h-4 w-4" />
                عرض النشاط
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 card-hover">
              <CardContent className="p-4 lg:p-5">
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs lg:text-sm text-muted-foreground arabic-text truncate">{stat.title}</p>
                    <p className="mt-1 text-xl lg:text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 arabic-text">{stat.subValue}</p>
                  </div>
                  <div className={`rounded-xl p-2 lg:p-2.5 bg-gradient-to-br ${stat.color} text-white shadow-lg flex-shrink-0`}>
                    <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
                  </div>
                </div>
                {stat.trend !== null && (
                  <div className={`mt-2 lg:mt-3 flex items-center text-xs ${
                    stat.trendUp ? 'text-emerald-600' : 'text-rose-600'
                  }`}>
                    {stat.trendUp ? (
                      <ArrowUpRight className="ml-1 h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="ml-1 h-3 w-3" />
                    )}
                    <span className="arabic-text">{stat.trend} هذا الشهر</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Dashboard Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Attendance Trend Chart */}
          <Card className="overflow-hidden">
            <CardHeader className="pb-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2 arabic-heading">
                    <Activity className="h-5 w-5 text-primary" />
                    اتجاه الحضور
                  </CardTitle>
                  <CardDescription className="arabic-text mt-1">آخر 7 أيام</CardDescription>
                </div>
                <Tabs value={timeRange} onValueChange={setTimeRange}>
                  <TabsList className="h-8">
                    <TabsTrigger value="week" className="text-xs arabic-text">أسبوع</TabsTrigger>
                    <TabsTrigger value="month" className="text-xs arabic-text">شهر</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] lg:h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendanceTrend}>
                    <defs>
                      <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorLate" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="present" stackId="1" stroke="#10b981" fill="url(#colorPresent)" name="حاضر" />
                    <Area type="monotone" dataKey="late" stackId="1" stroke="#f59e0b" fill="url(#colorLate)" name="متأخر" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Charts Row */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Task Status Chart */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2 arabic-heading">
                  <Target className="h-5 w-5 text-primary" />
                  حالة المهام
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] lg:h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={taskStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {taskStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex flex-wrap justify-center gap-2 lg:gap-3">
                  {taskStatusData.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-muted-foreground arabic-text">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Department Stats */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2 arabic-heading">
                  <Building2 className="h-5 w-5 text-primary" />
                  الموظفين حسب القسم
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] lg:h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={departmentData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                      <XAxis type="number" tick={{ fontSize: 10 }} />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 9 }} width={70} />
                      <Tooltip />
                      <Bar dataKey="employees" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column - Activity & Quick Info */}
        <div className="space-y-6">
          {/* Today's Attendance */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2 arabic-heading">
                <Clock className="h-4 w-4 text-primary" />
                حضور اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[180px] lg:h-[200px]">
                <div className="space-y-3">
                  {todayAttendance.length === 0 ? (
                    <p className="text-center text-muted-foreground text-sm py-8 arabic-text">لا يوجد سجلات حضور لليوم</p>
                  ) : (
                    todayAttendance.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between rounded-xl border p-3 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                              {record.employeeName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="text-sm font-medium arabic-text truncate">{record.employeeName}</p>
                            <p className="text-xs text-muted-foreground">
                              {record.checkIn} - {record.checkOut}
                            </p>
                          </div>
                        </div>
                        <Badge 
                          variant={record.status === 'present' ? 'default' : 'secondary'}
                          className="text-xs arabic-text flex-shrink-0"
                        >
                          {record.status === 'present' ? 'حاضر' : record.status === 'late' ? 'متأخر' : 'غائب'}
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Pending Leave Requests */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2 arabic-heading">
                  <Calendar className="h-4 w-4 text-primary" />
                  طلبات الإجازة المعلقة
                </CardTitle>
                {pendingLeaves.length > 0 && (
                  <Badge variant="secondary" className="text-xs font-semibold">{pendingLeaves.length}</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[150px] lg:h-[180px]">
                <div className="space-y-3">
                  {pendingLeaves.length === 0 ? (
                    <p className="text-center text-muted-foreground text-sm py-8 arabic-text">لا توجد طلبات معلقة</p>
                  ) : (
                    pendingLeaves.map((leave) => (
                      <div
                        key={leave.id}
                        className="flex items-center justify-between rounded-xl border p-3 hover:bg-muted/50 transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium arabic-text truncate">{leave.employeeName}</p>
                          <p className="text-xs text-muted-foreground arabic-text">
                            {leave.leaveType === 'annual' ? 'إجازة سنوية' : 
                             leave.leaveType === 'sick' ? 'إجازة مرضية' : 'إجازة طارئة'} - {leave.days} أيام
                          </p>
                        </div>
                        <Button size="sm" variant="outline" className="h-7 text-xs arabic-text flex-shrink-0">
                          مراجعة
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2 arabic-heading">
                <Activity className="h-4 w-4 text-primary" />
                آخر النشاطات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[180px] lg:h-[200px]">
                <div className="space-y-3">
                  {recentActivity.length === 0 ? (
                    <p className="text-center text-muted-foreground text-sm py-8 arabic-text">لا توجد نشاطات</p>
                  ) : (
                    recentActivity.map((log) => (
                      <div key={log.id} className="flex items-start gap-3">
                        <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm arabic-text leading-relaxed">
                            <span className="font-semibold">{log.userName}</span>{' '}
                            <span className="text-muted-foreground">{log.action}</span>{' '}
                            <span className="font-semibold">{log.entityName}</span>
                          </p>
                          <p className="text-xs text-muted-foreground/70 mt-0.5">
                            {new Date(log.timestamp).toLocaleDateString('ar-SA', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Tasks & Upcoming Trainings */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Tasks */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2 arabic-heading">
                <CheckSquare className="h-5 w-5 text-primary" />
                أحدث المهام
              </CardTitle>
              <Button variant="ghost" size="sm" className="h-8 text-xs arabic-text">
                عرض الكل
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      task.status === 'completed' ? 'bg-emerald-100 text-emerald-600' :
                      task.status === 'in_progress' ? 'bg-blue-100 text-blue-600' :
                      'bg-amber-100 text-amber-600'
                    }`}>
                      <CheckSquare className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium arabic-text truncate">{task.title}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
                        <span className="arabic-text">{task.assignedToName}</span>
                        <span>•</span>
                        <span className="arabic-text">{task.department}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-left flex-shrink-0">
                    <Badge 
                      variant={task.status === 'completed' ? 'default' : 'secondary'}
                      className="text-xs arabic-text"
                    >
                      {task.status === 'completed' ? 'مكتملة' : 
                       task.status === 'in_progress' ? 'قيد التنفيذ' : 'معلقة'}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(task.dueDate).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Trainings */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2 arabic-heading">
                <GraduationCap className="h-5 w-5 text-primary" />
                الدورات القادمة
              </CardTitle>
              <Button variant="ghost" size="sm" className="h-8 text-xs arabic-text">
                عرض الكل
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTrainings.length === 0 ? (
                <p className="text-center text-muted-foreground py-8 arabic-text">لا توجد دورات قادمة</p>
              ) : (
                upcomingTrainings.map((training) => (
                  <div
                    key={training.id}
                    className="rounded-xl border p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium arabic-text">{training.title}</p>
                        <p className="text-sm text-muted-foreground mt-1 arabic-text">
                          المدرب: {training.instructor}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs flex-shrink-0">
                        {training.enrolled}/{training.maxParticipants}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground flex-wrap">
                      <span className="flex items-center gap-1 arabic-text">
                        <Calendar className="h-4 w-4" />
                        {new Date(training.startDate).toLocaleDateString('ar-SA')}
                      </span>
                      <span className="flex items-center gap-1 arabic-text">
                        <Clock className="h-4 w-4" />
                        {training.duration} ساعة
                      </span>
                    </div>
                    <Progress 
                      value={(training.enrolled / training.maxParticipants) * 100} 
                      className="mt-3 h-1.5"
                    />
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
