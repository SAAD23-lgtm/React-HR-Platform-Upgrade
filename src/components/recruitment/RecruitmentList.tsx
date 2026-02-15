import { useState } from 'react';
import { useHRStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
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
  Briefcase,
  Users,
  MapPin,
  DollarSign,
  Calendar,
  Eye,
  CheckCircle2,
  XCircle,
  Star,
  FileText,
  Mail,
  Phone,
  MoreHorizontal,
  ExternalLink,
} from 'lucide-react';

const jobStatusConfig = {
  draft: { label: 'مسودة', color: 'bg-gray-500' },
  published: { label: 'منشورة', color: 'bg-green-500' },
  closed: { label: 'مغلقة', color: 'bg-red-500' },
  filled: { label: 'مشغولة', color: 'bg-blue-500' },
};

const applicantStatusConfig = {
  new: { label: 'جديد', color: 'bg-blue-500' },
  screening: { label: 'فحص', color: 'bg-yellow-500' },
  interview: { label: 'مقابلة', color: 'bg-purple-500' },
  offer: { label: 'عرض', color: 'bg-orange-500' },
  hired: { label: 'تم التعيين', color: 'bg-green-500' },
  rejected: { label: 'مرفوض', color: 'bg-red-500' },
};

export function RecruitmentList() {
  const { jobPostings, applicants, departments, addJobPosting, updateJobPosting, updateApplicant, hireApplicant } = useHRStore();
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddJobDialogOpen, setIsAddJobDialogOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<string | null>(null);

  // Form state for new job
  const [jobForm, setJobForm] = useState({
    title: '',
    department: '',
    location: '',
    type: 'full_time' as const,
    description: '',
    requirements: '',
    responsibilities: '',
    salaryMin: '',
    salaryMax: '',
    benefits: '',
  });

  const filteredJobs = jobPostings.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredApplicants = applicants.filter((app) =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Statistics
  const stats = {
    openJobs: jobPostings.filter(j => j.status === 'published').length,
    totalApplicants: applicants.length,
    newApplicants: applicants.filter(a => a.status === 'new').length,
    hiredThisMonth: applicants.filter(a => a.status === 'hired').length,
  };

  const handleAddJob = () => {
    if (jobForm.title && jobForm.department) {
      addJobPosting({
        ...jobForm,
        requirements: jobForm.requirements.split('\n').filter(r => r.trim()),
        responsibilities: jobForm.responsibilities.split('\n').filter(r => r.trim()),
        benefits: jobForm.benefits.split('\n').filter(b => b.trim()),
        salaryMin: Number(jobForm.salaryMin) || undefined,
        salaryMax: Number(jobForm.salaryMax) || undefined,
        status: 'draft',
      });
      setIsAddJobDialogOpen(false);
      resetJobForm();
    }
  };

  const resetJobForm = () => {
    setJobForm({
      title: '',
      department: '',
      location: '',
      type: 'full_time',
      description: '',
      requirements: '',
      responsibilities: '',
      salaryMin: '',
      salaryMax: '',
      benefits: '',
    });
  };

  const getJobStatusBadge = (status: keyof typeof jobStatusConfig) => {
    const config = jobStatusConfig[status];
    return <Badge className={`${config.color} text-white`}>{config.label}</Badge>;
  };

  const getApplicantStatusBadge = (status: keyof typeof applicantStatusConfig) => {
    const config = applicantStatusConfig[status];
    return <Badge className={`${config.color} text-white`}>{config.label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">الوظائف المفتوحة</p>
                <p className="text-2xl font-bold">{stats.openJobs}</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">إجمالي المتقدمين</p>
                <p className="text-2xl font-bold">{stats.totalApplicants}</p>
              </div>
              <div className="rounded-lg bg-green-100 p-3">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">متقدمين جدد</p>
                <p className="text-2xl font-bold text-amber-600">{stats.newApplicants}</p>
              </div>
              <div className="rounded-lg bg-amber-100 p-3">
                <Star className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">تم التعيين</p>
                <p className="text-2xl font-bold text-emerald-600">{stats.hiredThisMonth}</p>
              </div>
              <div className="rounded-lg bg-emerald-100 p-3">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TabsList>
            <TabsTrigger value="jobs">الوظائف</TabsTrigger>
            <TabsTrigger value="applicants">المتقدمين</TabsTrigger>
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
            {activeTab === 'jobs' && (
              <Dialog open={isAddJobDialogOpen} onOpenChange={setIsAddJobDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="ml-2 h-4 w-4" />
                    وظيفة جديدة
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>إضافة وظيفة جديدة</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">عنوان الوظيفة *</Label>
                      <Input
                        id="title"
                        value={jobForm.title}
                        onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                        placeholder="مثال: مطور برمجيات"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="department">القسم *</Label>
                        <Select
                          value={jobForm.department}
                          onValueChange={(value) => setJobForm({ ...jobForm, department: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="اختر القسم" />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map((dept) => (
                              <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="type">نوع الوظيفة</Label>
                        <Select
                          value={jobForm.type}
                          onValueChange={(value: any) => setJobForm({ ...jobForm, type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="full_time">دوام كامل</SelectItem>
                            <SelectItem value="part_time">دوام جزئي</SelectItem>
                            <SelectItem value="contract">عقد</SelectItem>
                            <SelectItem value="intern">تدريب</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">الموقع</Label>
                      <Input
                        id="location"
                        value={jobForm.location}
                        onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                        placeholder="الرياض، جدة، إلخ"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="salaryMin">الحد الأدنى للراتب</Label>
                        <Input
                          id="salaryMin"
                          type="number"
                          value={jobForm.salaryMin}
                          onChange={(e) => setJobForm({ ...jobForm, salaryMin: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="salaryMax">الحد الأقصى للراتب</Label>
                        <Input
                          id="salaryMax"
                          type="number"
                          value={jobForm.salaryMax}
                          onChange={(e) => setJobForm({ ...jobForm, salaryMax: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">الوصف</Label>
                      <Textarea
                        id="description"
                        value={jobForm.description}
                        onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="requirements">المتطلبات (سطر لكل متطلب)</Label>
                      <Textarea
                        id="requirements"
                        value={jobForm.requirements}
                        onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                        rows={3}
                        placeholder="خبرة 3 سنوات&#10;إجادة اللغة الإنجليزية"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="responsibilities">المسؤوليات (سطر لكل مسؤولية)</Label>
                      <Textarea
                        id="responsibilities"
                        value={jobForm.responsibilities}
                        onChange={(e) => setJobForm({ ...jobForm, responsibilities: e.target.value })}
                        rows={3}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">إلغاء</Button>
                    </DialogClose>
                    <Button onClick={handleAddJob}>إضافة الوظيفة</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        <TabsContent value="jobs" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="group hover:shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {job.location || 'غير محدد'}
                      </CardDescription>
                    </div>
                    {getJobStatusBadge(job.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Briefcase className="h-4 w-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        {job.applicants} متقدم
                      </span>
                    </div>
                    {(job.salaryMin || job.salaryMax) && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <DollarSign className="h-4 w-4" />
                        {job.salaryMin?.toLocaleString('ar-SA')} - {job.salaryMax?.toLocaleString('ar-SA')} ريال
                      </div>
                    )}
                    <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                    <div className="flex gap-2 pt-2">
                      {job.status === 'draft' && (
                        <Button 
                          size="sm" 
                          className="flex-1"
                          onClick={() => updateJobPosting(job.id, { status: 'published', postedAt: new Date().toISOString() })}
                        >
                          نشر
                        </Button>
                      )}
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className="ml-2 h-4 w-4" />
                        عرض
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="applicants" className="mt-6">
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>المتقدم</TableHead>
                  <TableHead>الوظيفة</TableHead>
                  <TableHead>تاريخ التقديم</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>التقييم</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplicants.map((applicant) => (
                  <TableRow key={applicant.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs bg-primary/10 text-primary">
                            {applicant.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{applicant.name}</p>
                          <p className="text-sm text-muted-foreground">{applicant.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{applicant.jobTitle}</TableCell>
                    <TableCell>{new Date(applicant.appliedAt).toLocaleDateString('ar-SA')}</TableCell>
                    <TableCell>{getApplicantStatusBadge(applicant.status)}</TableCell>
                    <TableCell>
                      {applicant.rating ? (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{applicant.rating}/5</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {applicant.status !== 'hired' && applicant.status !== 'rejected' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="text-green-600"
                              onClick={() => updateApplicant(applicant.id, { status: 'interview' })}
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="text-red-600"
                              onClick={() => updateApplicant(applicant.id, { status: 'rejected' })}
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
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
