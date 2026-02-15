import { useState } from 'react';
import { useHRStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  Upload,
  FileText,
  File,
  Download,
  Eye,
  Lock,
  FolderOpen,
  FileSpreadsheet,
  FileIcon,
} from 'lucide-react';

const documentTypes = {
  contract: { label: 'عقد', icon: FileText, color: 'bg-blue-500' },
  id: { label: 'هوية', icon: File, color: 'bg-green-500' },
  certificate: { label: 'شهادة', icon: FileSpreadsheet, color: 'bg-purple-500' },
  report: { label: 'تقرير', icon: FileText, color: 'bg-orange-500' },
  policy: { label: 'سياسة', icon: FileIcon, color: 'bg-red-500' },
  other: { label: 'أخرى', icon: File, color: 'bg-gray-500' },
};

export function DocumentsList() {
  const { documents, employees, addDocument } = useHRStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    type: 'other' as keyof typeof documentTypes,
    category: '',
    employeeId: '',
    isConfidential: false,
  });

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || doc.type === typeFilter;
    return matchesSearch && matchesType;
  });

  // Statistics
  const stats = {
    total: documents.length,
    contracts: documents.filter(d => d.type === 'contract').length,
    certificates: documents.filter(d => d.type === 'certificate').length,
    confidential: documents.filter(d => d.isConfidential).length,
  };

  const handleUpload = () => {
    if (formData.name && formData.type) {
      const employee = employees.find((e) => e.id === formData.employeeId);
      addDocument({
        ...formData,
        employeeName: employee?.name,
        department: employee?.department,
        fileUrl: '/documents/' + formData.name,
        fileSize: 1024 * 1024,
        uploadedBy: useHRStore.getState().currentUser?.name || '',
        tags: [],
      });
      setIsUploadDialogOpen(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'other',
      category: '',
      employeeId: '',
      isConfidential: false,
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">إجمالي المستندات</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <FolderOpen className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">العقود</p>
                <p className="text-2xl font-bold text-emerald-600">{stats.contracts}</p>
              </div>
              <div className="rounded-lg bg-emerald-100 p-3">
                <FileText className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">الشهادات</p>
                <p className="text-2xl font-bold text-purple-600">{stats.certificates}</p>
              </div>
              <div className="rounded-lg bg-purple-100 p-3">
                <FileSpreadsheet className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">سرية</p>
                <p className="text-2xl font-bold text-amber-600">{stats.confidential}</p>
              </div>
              <div className="rounded-lg bg-amber-100 p-3">
                <Lock className="h-6 w-6 text-amber-600" />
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
              placeholder="البحث في المستندات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="النوع" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأنواع</SelectItem>
              {Object.entries(documentTypes).map(([key, config]) => (
                <SelectItem key={key} value={key}>{config.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="ml-2 h-4 w-4" />
              رفع مستند
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>رفع مستند جديد</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">اسم المستند *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="أدخل اسم المستند"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">النوع *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: any) => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(documentTypes).map(([key, config]) => (
                        <SelectItem key={key} value={key}>{config.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">التصنيف</Label>
                  <Input
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="مثال: عقود 2024"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="employee">الموظف (اختياري)</Label>
                <Select
                  value={formData.employeeId}
                  onValueChange={(value) => setFormData({ ...formData, employeeId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الموظف" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map((emp) => (
                      <SelectItem key={emp.id} value={emp.id}>{emp.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="confidential"
                  checked={formData.isConfidential}
                  onChange={(e) => setFormData({ ...formData, isConfidential: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="confidential" className="text-sm cursor-pointer">
                  مستند سري
                </Label>
              </div>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">اسحب الملفات هنا أو انقر للاختيار</p>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">إلغاء</Button>
              </DialogClose>
              <Button onClick={handleUpload}>رفع</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Documents Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {filteredDocuments.map((doc) => {
          const typeConfig = documentTypes[doc.type];
          const Icon = typeConfig.icon;
          return (
            <Card key={doc.id} className="group hover:shadow-lg transition-all">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`rounded-lg p-2 ${typeConfig.color} bg-opacity-10`}>
                    <Icon className={`h-6 w-6 ${typeConfig.color.replace('bg-', 'text-')}`} />
                  </div>
                  {doc.isConfidential && (
                    <Lock className="h-4 w-4 text-amber-500" />
                  )}
                </div>
                <h3 className="font-medium line-clamp-1 mb-1">{doc.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{doc.category}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <span>{formatFileSize(doc.fileSize)}</span>
                  <span>•</span>
                  <span>{new Date(doc.uploadedAt).toLocaleDateString('ar-SA')}</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="ml-2 h-4 w-4" />
                    عرض
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
