import { useState } from 'react';
import { useHRStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Building2,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Users,
  DollarSign,
  User,
  Briefcase,
} from 'lucide-react';
import type { Department } from '@/types';

export function DepartmentsList() {
  const { departments, employees, addDepartment, updateDepartment, deleteDepartment } = useHRStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Department>>({
    name: '',
    description: '',
    manager: '',
    budget: 0,
  });

  const filteredDepartments = departments.filter(
    (dept) =>
      dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.manager.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddDepartment = () => {
    if (formData.name && formData.manager) {
      addDepartment({
        ...formData,
        employeeCount: 0,
      } as Omit<Department, 'id'>);
      setIsAddDialogOpen(false);
      resetForm();
    }
  };

  const handleUpdateDepartment = () => {
    if (selectedDepartment && formData.name) {
      updateDepartment(selectedDepartment.id, formData);
      setIsEditDialogOpen(false);
      setSelectedDepartment(null);
    }
  };

  const handleDeleteDepartment = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا القسم؟')) {
      deleteDepartment(id);
    }
  };

  const openEditDialog = (department: Department) => {
    setSelectedDepartment(department);
    setFormData(department);
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (department: Department) => {
    setSelectedDepartment(department);
    setIsViewDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      manager: '',
      budget: 0,
    });
  };

  // Get employees in a department
  const getDepartmentEmployees = (deptName: string) => {
    return employees.filter((emp) => emp.department === deptName);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Building2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="البحث في الأقسام..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="ml-2 h-4 w-4" />
              قسم جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>إضافة قسم جديد</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">اسم القسم *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="أدخل اسم القسم"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">الوصف</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="أدخل وصف القسم"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="manager">المدير *</Label>
                <Select
                  value={formData.manager}
                  onValueChange={(value) => setFormData({ ...formData, manager: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر المدير" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map((emp) => (
                      <SelectItem key={emp.id} value={emp.name}>
                        {emp.name} - {emp.position}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">الميزانية</Label>
                <Input
                  id="budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">إلغاء</Button>
              </DialogClose>
              <Button onClick={handleAddDepartment}>إضافة</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Departments Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDepartments.length === 0 ? (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            لا توجد أقسام مطابقة للبحث
          </div>
        ) : (
          filteredDepartments.map((department) => {
            const deptEmployees = getDepartmentEmployees(department.name);
            return (
              <Card key={department.id} className="relative">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{department.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{department.manager}</p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openViewDialog(department)}>
                          <Eye className="ml-2 h-4 w-4" />
                          عرض
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEditDialog(department)}>
                          <Edit className="ml-2 h-4 w-4" />
                          تعديل
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteDepartment(department.id)}
                        >
                          <Trash2 className="ml-2 h-4 w-4" />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {department.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-muted p-3">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Users className="h-4 w-4" />
                        <span className="text-xs">الموظفين</span>
                      </div>
                      <p className="text-xl font-bold">{deptEmployees.length}</p>
                    </div>
                    <div className="rounded-lg bg-muted p-3">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <DollarSign className="h-4 w-4" />
                        <span className="text-xs">الميزانية</span>
                      </div>
                      <p className="text-xl font-bold">
                        {(department.budget / 1000).toFixed(0)}K
                      </p>
                    </div>
                  </div>

                  {/* Employee Avatars */}
                  {deptEmployees.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs text-muted-foreground mb-2">فريق العمل</p>
                      <div className="flex -space-x-2 rtl:space-x-reverse">
                        {deptEmployees.slice(0, 4).map((emp) => (
                          <div
                            key={emp.id}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium border-2 border-background"
                            title={emp.name}
                          >
                            {emp.name.charAt(0)}
                          </div>
                        ))}
                        {deptEmployees.length > 4 && (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground text-xs font-medium border-2 border-background">
                            +{deptEmployees.length - 4}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>تعديل القسم</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">اسم القسم</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">الوصف</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-manager">المدير</Label>
              <Select
                value={formData.manager}
                onValueChange={(value) => setFormData({ ...formData, manager: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((emp) => (
                    <SelectItem key={emp.id} value={emp.name}>
                      {emp.name} - {emp.position}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-budget">الميزانية</Label>
              <Input
                id="edit-budget"
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">إلغاء</Button>
            </DialogClose>
            <Button onClick={handleUpdateDepartment}>حفظ التغييرات</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تفاصيل القسم</DialogTitle>
          </DialogHeader>
          {selectedDepartment && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{selectedDepartment.name}</h3>
                  <p className="text-muted-foreground">{selectedDepartment.description}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-muted p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <User className="h-5 w-5" />
                    <span>المدير</span>
                  </div>
                  <p className="text-lg font-semibold">{selectedDepartment.manager}</p>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Users className="h-5 w-5" />
                    <span>الموظفين</span>
                  </div>
                  <p className="text-lg font-semibold">
                    {getDepartmentEmployees(selectedDepartment.name).length}
                  </p>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <DollarSign className="h-5 w-5" />
                    <span>الميزانية</span>
                  </div>
                  <p className="text-lg font-semibold">
                    {selectedDepartment.budget.toLocaleString('ar-SA')} ريال
                  </p>
                </div>
              </div>

              {/* Employees List */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  موظفو القسم
                </h4>
                <div className="space-y-2">
                  {getDepartmentEmployees(selectedDepartment.name).length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">
                      لا يوجد موظفين في هذا القسم
                    </p>
                  ) : (
                    getDepartmentEmployees(selectedDepartment.name).map((emp) => (
                      <div
                        key={emp.id}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-medium">
                            {emp.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium">{emp.name}</p>
                            <p className="text-sm text-muted-foreground">{emp.position}</p>
                          </div>
                        </div>
                        <Badge
                          variant={emp.status === 'active' ? 'default' : 'secondary'}
                        >
                          {emp.status === 'active'
                            ? 'نشط'
                            : emp.status === 'on_leave'
                            ? 'في إجازة'
                            : 'غير نشط'}
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
