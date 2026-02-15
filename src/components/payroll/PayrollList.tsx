import { useState } from 'react';
import { useHRStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  Plus,
  DollarSign,
  Download,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calculator,
} from 'lucide-react';

const statusConfig = {
  draft: { label: 'مسودة', color: 'bg-gray-500', icon: Clock },
  processed: { label: 'معالجة', color: 'bg-blue-500', icon: CheckCircle2 },
  paid: { label: 'مدفوع', color: 'bg-green-500', icon: CheckCircle2 },
};

export function PayrollList() {
  const { payrolls, employees, addPayroll, processPayroll, payPayroll } = useHRStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    employeeId: '',
    month: '',
    year: new Date().getFullYear(),
    baseSalary: 0,
    overtime: 0,
    bonus: 0,
  });

  const filteredPayrolls = payrolls.filter((payroll) => {
    const matchesSearch = payroll.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payroll.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMonth = selectedMonth === 'all' || payroll.month === selectedMonth;
    return matchesSearch && matchesMonth;
  });

  // Calculate statistics
  const stats = {
    totalPayroll: payrolls.reduce((sum, p) => sum + p.netSalary, 0),
    totalPaid: payrolls.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.netSalary, 0),
    totalPending: payrolls.filter(p => p.status !== 'paid').reduce((sum, p) => sum + p.netSalary, 0),
    averageSalary: payrolls.length > 0 ? payrolls.reduce((sum, p) => sum + p.netSalary, 0) / payrolls.length : 0,
  };

  const handleAddPayroll = () => {
    if (formData.employeeId && formData.month) {
      const employee = employees.find((e) => e.id === formData.employeeId);
      addPayroll({
        ...formData,
        employeeName: employee?.name || '',
        department: employee?.department || '',
        allowances: [],
        deductions: [],
        status: 'draft',
      });
      setIsAddDialogOpen(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      employeeId: '',
      month: '',
      year: new Date().getFullYear(),
      baseSalary: 0,
      overtime: 0,
      bonus: 0,
    });
  };

  const getStatusBadge = (status: keyof typeof statusConfig) => {
    const config = statusConfig[status];
    return (
      <Badge className={`${config.color} text-white`}>
        <config.icon className="ml-1 h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const months = [
    'يناير', 'فبراير', 'مارس', 'إبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ];

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">إجمالي الرواتب</p>
                <p className="text-2xl font-bold">{stats.totalPayroll.toLocaleString('ar-SA')} ريال</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">المدفوع</p>
                <p className="text-2xl font-bold text-green-600">{stats.totalPaid.toLocaleString('ar-SA')} ريال</p>
              </div>
              <div className="rounded-lg bg-green-100 p-3">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">المعلق</p>
                <p className="text-2xl font-bold text-amber-600">{stats.totalPending.toLocaleString('ar-SA')} ريال</p>
              </div>
              <div className="rounded-lg bg-amber-100 p-3">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">متوسط الراتب</p>
                <p className="text-2xl font-bold">{Math.round(stats.averageSalary).toLocaleString('ar-SA')} ريال</p>
              </div>
              <div className="rounded-lg bg-purple-100 p-3">
                <Calculator className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="البحث في الرواتب..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="الشهر" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأشهر</SelectItem>
              {months.map((month, index) => (
                <SelectItem key={index} value={month}>{month}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="ml-2 h-4 w-4" />
            تصدير
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="ml-2 h-4 w-4" />
                راتب جديد
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>إضافة راتب جديد</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="employee">الموظف *</Label>
                  <Select
                    value={formData.employeeId}
                    onValueChange={(value) => {
                      const employee = employees.find((e) => e.id === value);
                      setFormData({ 
                        ...formData, 
                        employeeId: value,
                        baseSalary: employee?.salary || 0,
                      });
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الموظف" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.filter(e => e.status === 'active').map((emp) => (
                        <SelectItem key={emp.id} value={emp.id}>
                          {emp.name} - {emp.position}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="month">الشهر *</Label>
                    <Select
                      value={formData.month}
                      onValueChange={(value) => setFormData({ ...formData, month: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الشهر" />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month, index) => (
                          <SelectItem key={index} value={month}>{month}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">السنة *</Label>
                    <Input
                      id="year"
                      type="number"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="baseSalary">الراتب الأساسي</Label>
                  <Input
                    id="baseSalary"
                    type="number"
                    value={formData.baseSalary}
                    onChange={(e) => setFormData({ ...formData, baseSalary: Number(e.target.value) })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="overtime">العمل الإضافي</Label>
                    <Input
                      id="overtime"
                      type="number"
                      value={formData.overtime}
                      onChange={(e) => setFormData({ ...formData, overtime: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bonus">المكافآت</Label>
                    <Input
                      id="bonus"
                      type="number"
                      value={formData.bonus}
                      onChange={(e) => setFormData({ ...formData, bonus: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">إلغاء</Button>
                </DialogClose>
                <Button onClick={handleAddPayroll}>إضافة</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Payroll Table */}
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>الموظف</TableHead>
              <TableHead>الشهر/السنة</TableHead>
              <TableHead>الراتب الأساسي</TableHead>
              <TableHead>الإضافي</TableHead>
              <TableHead>الخصومات</TableHead>
              <TableHead>الصافي</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPayrolls.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  لا توجد سجلات رواتب
                </TableCell>
              </TableRow>
            ) : (
              filteredPayrolls.map((payroll) => (
                <TableRow key={payroll.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{payroll.employeeName}</p>
                      <p className="text-sm text-muted-foreground">{payroll.department}</p>
                    </div>
                  </TableCell>
                  <TableCell>{payroll.month} {payroll.year}</TableCell>
                  <TableCell>{payroll.baseSalary.toLocaleString('ar-SA')} ريال</TableCell>
                  <TableCell className="text-green-600">
                    +{(payroll.overtime + payroll.bonus).toLocaleString('ar-SA')}
                  </TableCell>
                  <TableCell className="text-red-600">
                    -{payroll.totalDeductions.toLocaleString('ar-SA')}
                  </TableCell>
                  <TableCell className="font-bold">{payroll.netSalary.toLocaleString('ar-SA')} ريال</TableCell>
                  <TableCell>{getStatusBadge(payroll.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {payroll.status === 'draft' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => processPayroll(payroll.id)}
                        >
                          معالجة
                        </Button>
                      )}
                      {payroll.status === 'processed' && (
                        <Button 
                          size="sm"
                          onClick={() => payPayroll(payroll.id, 'تحويل بنكي')}
                        >
                          دفع
                        </Button>
                      )}
                      <Button size="sm" variant="ghost">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
