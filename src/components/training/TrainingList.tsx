import { useState } from 'react';
import { useHRStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  GraduationCap,
  Calendar,
  Clock,
  MapPin,
  Users,
  BookOpen,
  CheckCircle2,
  Play,
  Award,
  MoreHorizontal,
  Video,
  Users2,
} from 'lucide-react';

const statusConfig = {
  upcoming: { label: 'قادمة', color: 'bg-blue-500' },
  ongoing: { label: 'جارية', color: 'bg-green-500' },
  completed: { label: 'مكتملة', color: 'bg-gray-500' },
  cancelled: { label: 'ملغاة', color: 'bg-red-500' },
};

export function TrainingList() {
  const { trainings, trainingEnrollments, employees, addTraining, enrollInTraining, updateTrainingProgress } = useHRStore();
  const [activeTab, setActiveTab] = useState('trainings');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'online' as const,
    category: '',
    instructor: '',
    startDate: '',
    endDate: '',
    duration: 0,
    location: '',
    maxParticipants: 20,
  });

  const filteredTrainings = trainings.filter((training) =>
    training.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    training.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEnrollments = trainingEnrollments.filter((enrollment) =>
    enrollment.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    enrollment.trainingTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Statistics
  const stats = {
    totalTrainings: trainings.length,
    upcoming: trainings.filter(t => t.status === 'upcoming').length,
    ongoing: trainings.filter(t => t.status === 'ongoing').length,
    completed: trainings.filter(t => t.status === 'completed').length,
    totalEnrollments: trainingEnrollments.length,
    completedEnrollments: trainingEnrollments.filter(e => e.status === 'completed').length,
  };

  const handleAddTraining = () => {
    if (formData.title && formData.instructor) {
      addTraining({
        ...formData,
        status: 'upcoming',
        materials: [],
      });
      setIsAddDialogOpen(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'online',
      category: '',
      instructor: '',
      startDate: '',
      endDate: '',
      duration: 0,
      location: '',
      maxParticipants: 20,
    });
  };

  const getStatusBadge = (status: keyof typeof statusConfig) => {
    const config = statusConfig[status];
    return <Badge className={`${config.color} text-white`}>{config.label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">إجمالي الدورات</p>
                <p className="text-2xl font-bold">{stats.totalTrainings}</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <GraduationCap className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">قادمة</p>
                <p className="text-2xl font-bold text-blue-600">{stats.upcoming}</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">جارية</p>
                <p className="text-2xl font-bold text-green-600">{stats.ongoing}</p>
              </div>
              <div className="rounded-lg bg-green-100 p-3">
                <Play className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">المسجلين</p>
                <p className="text-2xl font-bold text-purple-600">{stats.totalEnrollments}</p>
              </div>
              <div className="rounded-lg bg-purple-100 p-3">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">مكتملة</p>
                <p className="text-2xl font-bold text-emerald-600">{stats.completedEnrollments}</p>
              </div>
              <div className="rounded-lg bg-emerald-100 p-3">
                <Award className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TabsList>
            <TabsTrigger value="trainings">الدورات</TabsTrigger>
            <TabsTrigger value="enrollments">التسجيلات</TabsTrigger>
          </TabsList>
          
          <div className="flex gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="البحث..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
            </div>
            {activeTab === 'trainings' && (
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="ml-2 h-4 w-4" />
                    دورة جديدة
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>إضافة دورة تدريبية جديدة</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">عنوان الدورة *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">الوصف</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="type">النوع</Label>
                        <Select
                          value={formData.type}
                          onValueChange={(value: any) => setFormData({ ...formData, type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="online">أونلاين</SelectItem>
                            <SelectItem value="in_person">حضوري</SelectItem>
                            <SelectItem value="workshop">ورشة عمل</SelectItem>
                            <SelectItem value="seminar">ندوة</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">التصنيف</Label>
                        <Input
                          id="category"
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          placeholder="مثال: تقنية، إدارة"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="instructor">المدرب *</Label>
                      <Input
                        id="instructor"
                        value={formData.instructor}
                        onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="startDate">تاريخ البدء</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={formData.startDate}
                          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="endDate">تاريخ الانتهاء</Label>
                        <Input
                          id="endDate"
                          type="date"
                          value={formData.endDate}
                          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="duration">المدة (ساعات)</Label>
                        <Input
                          id="duration"
                          type="number"
                          value={formData.duration}
                          onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="maxParticipants">الحد الأقصى</Label>
                        <Input
                          id="maxParticipants"
                          type="number"
                          value={formData.maxParticipants}
                          onChange={(e) => setFormData({ ...formData, maxParticipants: Number(e.target.value) })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">الموقع</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="رابط الأونلاين أو مكان الحضور"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">إلغاء</Button>
                    </DialogClose>
                    <Button onClick={handleAddTraining}>إضافة</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        <TabsContent value="trainings" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTrainings.map((training) => (
              <Card key={training.id} className="group hover:shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{training.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <Users2 className="h-3 w-3" />
                        {training.instructor}
                      </CardDescription>
                    </div>
                    {getStatusBadge(training.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{training.description}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(training.startDate).toLocaleDateString('ar-SA')} - {new Date(training.endDate).toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{training.duration} ساعة</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{training.location || 'أونلاين'}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">الاشتراكات</span>
                      <span>{training.enrolled}/{training.maxParticipants}</span>
                    </div>
                    <Progress value={(training.enrolled / training.maxParticipants) * 100} className="h-2" />
                  </div>

                  {training.status === 'upcoming' && (
                    <Button 
                      className="w-full mt-4" 
                      size="sm"
                      onClick={() => {
                        const employeeId = employees[0]?.id;
                        if (employeeId) enrollInTraining(training.id, employeeId);
                      }}
                    >
                      <Plus className="ml-2 h-4 w-4" />
                      تسجيل موظف
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="enrollments" className="mt-6">
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>الموظف</TableHead>
                  <TableHead>الدورة</TableHead>
                  <TableHead>تاريخ التسجيل</TableHead>
                  <TableHead>التقدم</TableHead>
                  <TableHead>الحالة</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEnrollments.map((enrollment) => (
                  <TableRow key={enrollment.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs bg-primary/10 text-primary">
                            {enrollment.employeeName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{enrollment.employeeName}</span>
                      </div>
                    </TableCell>
                    <TableCell>{enrollment.trainingTitle}</TableCell>
                    <TableCell>{new Date(enrollment.enrolledAt).toLocaleDateString('ar-SA')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={enrollment.progress} className="w-20 h-2" />
                        <span className="text-sm">{enrollment.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={enrollment.status === 'completed' ? 'default' : 'secondary'}>
                        {enrollment.status === 'completed' ? 'مكتمل' : 
                         enrollment.status === 'in_progress' ? 'جاري' : 'مسجل'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
