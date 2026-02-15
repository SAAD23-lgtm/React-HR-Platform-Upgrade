import { useState } from 'react';
import { useHRStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts';
import {
  Download,
  FileText,
  Users,
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  Briefcase,
  CheckCircle2,
  Clock,
  AlertCircle,
  PieChart as PieChartIcon,
  BarChart3,
  Activity,
} from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export function ReportsDashboard() {
  const { employees, departments, tasks, attendance, leaveRequests, payrolls, jobPostings, trainings } = useHRStore();
  const [reportPeriod, setReportPeriod] = useState('month');

  // Employee Statistics
  const employeeStats = {
    byDepartment: departments.map(dept => ({
      name: dept.name.substring(0, 15) + '...',
      count: employees.filter(e => e.department === dept.name).length,
    })),
    byStatus: [
      { name: 'نشط', value: employees.filter(e => e.status === 'active').length },
      { name: 'في إجازة', value: employees.filter(e => e.status === 'on_leave').length },
      { name: 'غير نشط', value: employees.filter(e => e.status === 'inactive').length },
    ],
    byContract: [
      { name: 'دوام كامل', value: employees.filter(e => e.contractType === 'full_time').length },
      { name: 'دوام جزئي', value: employees.filter(e => e.contractType === 'part_time').length },
      { name: 'عقد', value: employees.filter(e => e.contractType === 'contract').length },
    ],
  };

  // Task Statistics
  const taskStats = {
    byStatus: [
      { name: 'معلقة', value: tasks.filter(t => t.status === 'pending').length },
      { name: 'قيد التنفيذ', value: tasks.filter(t => t.status === 'in_progress').length },
      { name: 'مكتملة', value: tasks.filter(t => t.status === 'completed').length },
      { name: 'ملغاة', value: tasks.filter(t => t.status === 'cancelled').length },
    ],
    byPriority: [
      { name: 'منخفضة', value: tasks.filter(t => t.priority === 'low').length },
      { name: 'متوسطة', value: tasks.filter(t => t.priority === 'medium').length },
      { name: 'عالية', value: tasks.filter(t => t.priority === 'high').length },
      { name: 'عاجلة', value: tasks.filter(t => t.priority === 'urgent').length },
    ],
  };

  // Attendance Statistics (last 7 days)
  const attendanceStats = Array.from({ length: 7 }, (_, i) => {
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

  // Leave Statistics
  const leaveStats = {
    byType: [
      { name: 'سنوية', value: leaveRequests.filter(l => l.leaveType === 'annual').length },
      { name: 'مرضية', value: leaveRequests.filter(l => l.leaveType === 'sick').length },
      { name: 'طارئة', value: leaveRequests.filter(l => l.leaveType === 'emergency').length },
      { name: 'أخرى', value: leaveRequests.filter(l => !['annual', 'sick', 'emergency'].includes(l.leaveType)).length },
    ],
    byStatus: [
      { name: 'معلقة', value: leaveRequests.filter(l => l.status === 'pending').length },
      { name: 'معتمدة', value: leaveRequests.filter(l => l.status === 'approved').length },
      { name: 'مرفوضة', value: leaveRequests.filter(l => l.status === 'rejected').length },
    ],
  };

  // Payroll Statistics
  const payrollStats = {
    byStatus: [
      { name: 'مسودة', value: payrolls.filter(p => p.status === 'draft').length },
      { name: 'معالجة', value: payrolls.filter(p => p.status === 'processed').length },
      { name: 'مدفوعة', value: payrolls.filter(p => p.status === 'paid').length },
    ],
    totalByDepartment: departments.map(dept => ({
      name: dept.name.substring(0, 10) + '...',
      total: payrolls
        .filter(p => p.department === dept.name)
        .reduce((sum, p) => sum + p.netSalary, 0) / 1000,
    })),
  };

  // Summary Cards
  const summaryCards = [
    {
      title: 'إجمالي الموظفين',
      value: employees.length,
      subValue: `${employees.filter(e => e.status === 'active').length} نشط`,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'المهام المكتملة',
      value: `${Math.round((tasks.filter(t => t.status === 'completed').length / Math.max(tasks.length, 1)) * 100)}%`,
      subValue: `${tasks.filter(t => t.status === 'completed').length} من ${tasks.length}`,
      icon: CheckCircle2,
      color: 'bg-green-500',
    },
    {
      title: 'متوسط الحضور',
      value: '85%',
      subValue: 'آخر 30 يوم',
      icon: Activity,
      color: 'bg-purple-500',
    },
    {
      title: 'إجمالي الرواتب',
      value: `${(payrolls.reduce((sum, p) => sum + p.netSalary, 0) / 1000).toFixed(0)}K`,
      subValue: 'ريال',
      icon: DollarSign,
      color: 'bg-amber-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">التقارير والإحصائيات</h2>
          <p className="text-muted-foreground">نظرة شاملة على أداء الشركة والموظفين</p>
        </div>
        <div className="flex gap-2">
          <Select value={reportPeriod} onValueChange={setReportPeriod}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">آخر أسبوع</SelectItem>
              <SelectItem value="month">آخر شهر</SelectItem>
              <SelectItem value="quarter">آخر ربع سنة</SelectItem>
              <SelectItem value="year">آخر سنة</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="ml-2 h-4 w-4" />
            تصدير التقرير
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{card.title}</p>
                    <p className="text-3xl font-bold mt-1">{card.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{card.subValue}</p>
                  </div>
                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Tabs */}
      <Tabs defaultValue="employees">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto">
          <TabsTrigger value="employees">الموظفين</TabsTrigger>
          <TabsTrigger value="tasks">المهام</TabsTrigger>
          <TabsTrigger value="attendance">الحضور</TabsTrigger>
          <TabsTrigger value="leave">الإجازات</TabsTrigger>
          <TabsTrigger value="payroll">الرواتب</TabsTrigger>
        </TabsList>

        <TabsContent value="employees" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  الموظفين حسب القسم
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={employeeStats.byDepartment}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-primary" />
                  حالة الموظفين
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={employeeStats.byStatus}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {employeeStats.byStatus.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {employeeStats.byStatus.map((item, index) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      <span className="text-sm">{item.name}: {item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  حالة المهام
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={taskStats.byStatus}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {taskStats.byStatus.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-primary" />
                  المهام حسب الأولوية
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={taskStats.byPriority} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={80} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                اتجاه الحضور (آخر 7 أيام)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendanceStats}>
                    <defs>
                      <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorAbsent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="present" stackId="1" stroke="#10b981" fill="url(#colorPresent)" name="حاضر" />
                    <Area type="monotone" dataKey="absent" stackId="1" stroke="#ef4444" fill="url(#colorAbsent)" name="غائب" />
                    <Area type="monotone" dataKey="late" stackId="1" stroke="#f59e0b" fill="#f59e0b" name="متأخر" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leave" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  الإجازات حسب النوع
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={leaveStats.byType}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {leaveStats.byType.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  حالة طلبات الإجازة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={leaveStats.byStatus}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payroll" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  حالة الرواتب
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={payrollStats.byStatus}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {payrollStats.byStatus.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  الرواتب حسب القسم (آلاف ريال)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={payrollStats.totalByDepartment} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Bar dataKey="total" fill="#10b981" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
