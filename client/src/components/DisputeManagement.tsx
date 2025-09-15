import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  MessageSquare, 
  Search,
  Filter,
  Eye,
  User,
  Calendar,
  DollarSign
} from 'lucide-react';

// Mock dispute data
const mockDisputes = [
  {
    id: 'DSP001',
    employeeId: 'EMP001',
    employeeName: 'Adithya Kumar',
    employeeAvatar: '/api/placeholder/40/40',
    title: 'Overtime Hours Not Calculated',
    category: 'overtime',
    description: 'My overtime hours for last week (8 hours on Dec 20-21) were not included in the salary calculation. I have the timesheet records as proof.',
    status: 'pending',
    priority: 'high',
    createdDate: '2024-12-15',
    expectedAmount: 95000,
    actualAmount: 91500,
    payPeriod: 'December 2024',
    comments: [
      {
        id: 1,
        author: 'Adithya Kumar',
        role: 'Employee',
        message: 'I worked 8 extra hours over the weekend but they are not reflected in my payslip.',
        timestamp: '2024-12-15 10:30 AM',
        isInternal: false
      }
    ]
  },
  {
    id: 'DSP002',
    employeeId: 'EMP002',
    employeeName: 'Ananya Sharma',
    employeeAvatar: '/api/placeholder/40/40',
    title: 'Tax Deduction Mismatch',
    category: 'tax',
    description: 'The tax deduction seems higher than expected based on my salary bracket. According to my calculations, it should be around ₹3,200 but ₹4,500 was deducted.',
    status: 'in-review',
    priority: 'medium',
    createdDate: '2024-11-28',
    expectedAmount: 78700,
    actualAmount: 75000,
    payPeriod: 'November 2024',
    assignedTo: 'HR Admin',
    comments: [
      {
        id: 1,
        author: 'Ananya Sharma',
        role: 'Employee',
        message: 'Please review the tax calculation for November payroll.',
        timestamp: '2024-11-28 02:15 PM',
        isInternal: false
      },
      {
        id: 2,
        author: 'HR Admin',
        role: 'HR',
        message: 'We are reviewing your tax bracket and deductions. Will get back to you within 2 business days.',
        timestamp: '2024-11-29 11:20 AM',
        isInternal: false
      }
    ]
  },
  {
    id: 'DSP003',
    employeeId: 'EMP003',
    employeeName: 'Rajesh Patel',
    employeeAvatar: '/api/placeholder/40/40',
    title: 'Missing Performance Bonus',
    category: 'bonus',
    description: 'The Q4 performance bonus mentioned in my appraisal was not included in December salary.',
    status: 'resolved',
    priority: 'medium',
    createdDate: '2024-12-10',
    resolvedDate: '2024-12-18',
    expectedAmount: 95000,
    actualAmount: 85000,
    payPeriod: 'December 2024',
    assignedTo: 'HR Admin',
    resolution: 'Bonus will be processed in January 2025 payroll as it was approved after December payroll generation.',
    comments: [
      {
        id: 1,
        author: 'Rajesh Patel',
        role: 'Employee',
        message: 'My Q4 bonus is missing from December salary.',
        timestamp: '2024-12-10 09:45 AM',
        isInternal: false
      },
      {
        id: 2,
        author: 'HR Admin',
        role: 'HR',
        message: 'Checking with finance team about the bonus approval timing.',
        timestamp: '2024-12-11 03:30 PM',
        isInternal: true
      },
      {
        id: 3,
        author: 'HR Admin',
        role: 'HR',
        message: 'The bonus was approved after December payroll processing. It will be included in January 2025 payroll.',
        timestamp: '2024-12-18 10:15 AM',
        isInternal: false
      }
    ]
  }
];

interface Dispute {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar: string;
  title: string;
  category: string;
  description: string;
  status: string;
  priority: string;
  createdDate: string;
  resolvedDate?: string;
  expectedAmount: number;
  actualAmount: number;
  payPeriod: string;
  assignedTo?: string;
  resolution?: string;
  comments: Array<{
    id: number;
    author: string;
    role: string;
    message: string;
    timestamp: string;
    isInternal: boolean;
  }>;
}

interface DisputeManagementProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DisputeManagement({ open, onOpenChange }: DisputeManagementProps) {
  const [disputes, setDisputes] = useState<Dispute[]>(mockDisputes);
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [newComment, setNewComment] = useState('');
  const [isInternal, setIsInternal] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-orange-100 text-orange-800">Pending</Badge>;
      case 'in-review':
        return <Badge className="bg-blue-100 text-blue-800">In Review</Badge>;
      case 'resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge variant="destructive">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low':
        return <Badge className="bg-gray-100 text-gray-800">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const filteredDisputes = disputes.filter(dispute => {
    const matchesSearch = dispute.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dispute.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dispute.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || dispute.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || dispute.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const pendingDisputes = disputes.filter(d => d.status === 'pending');
  const inReviewDisputes = disputes.filter(d => d.status === 'in-review');
  const resolvedDisputes = disputes.filter(d => d.status === 'resolved');

  const openDisputeDetail = (dispute: Dispute) => {
    setSelectedDispute(dispute);
    setIsDetailOpen(true);
  };

  const handleStatusChange = (disputeId: string, newStatus: string) => {
    setDisputes(disputes.map(dispute => 
      dispute.id === disputeId 
        ? { 
            ...dispute, 
            status: newStatus,
            resolvedDate: newStatus === 'resolved' ? new Date().toISOString().split('T')[0] : undefined
          }
        : dispute
    ));
    if (selectedDispute && selectedDispute.id === disputeId) {
      setSelectedDispute({
        ...selectedDispute,
        status: newStatus,
        resolvedDate: newStatus === 'resolved' ? new Date().toISOString().split('T')[0] : undefined
      });
    }
  };

  const handleAddComment = () => {
    if (!selectedDispute || !newComment.trim()) return;

    const comment = {
      id: selectedDispute.comments.length + 1,
      author: 'HR Admin',
      role: 'HR',
      message: newComment,
      timestamp: new Date().toLocaleString(),
      isInternal: isInternal
    };

    const updatedDispute = {
      ...selectedDispute,
      comments: [...selectedDispute.comments, comment]
    };

    setDisputes(disputes.map(d => d.id === selectedDispute.id ? updatedDispute : d));
    setSelectedDispute(updatedDispute);
    setNewComment('');
    setIsInternal(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Dispute Management
          </DialogTitle>
          <DialogDescription>
            Review and resolve employee payroll disputes
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="all">All Disputes ({disputes.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({pendingDisputes.length})</TabsTrigger>
              <TabsTrigger value="in-review">In Review ({inReviewDisputes.length})</TabsTrigger>
              <TabsTrigger value="resolved">Resolved ({resolvedDisputes.length})</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search disputes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-review">In Review</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <TabsContent value="all" className="space-y-4">
            {filteredDisputes.map((dispute) => (
              <Card key={dispute.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openDisputeDetail(dispute)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={dispute.employeeAvatar} alt={dispute.employeeName} />
                        <AvatarFallback>{dispute.employeeName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold">{dispute.title}</h3>
                          {getStatusBadge(dispute.status)}
                          {getPriorityBadge(dispute.priority)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {dispute.employeeName} • {dispute.employeeId} • {dispute.payPeriod}
                        </p>
                        <p className="text-sm line-clamp-2">{dispute.description}</p>
                        <div className="flex items-center space-x-4 mt-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Created: {dispute.createdDate}
                          </span>
                          {dispute.resolvedDate && (
                            <span className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Resolved: {dispute.resolvedDate}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" />
                            {dispute.comments.length} comments
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Expected</p>
                      <p className="font-semibold text-green-600">{formatCurrency(dispute.expectedAmount)}</p>
                      <p className="text-sm text-muted-foreground mt-1">Actual</p>
                      <p className="font-semibold">{formatCurrency(dispute.actualAmount)}</p>
                      <p className="text-sm text-muted-foreground mt-1">Difference</p>
                      <p className="font-semibold text-red-600">
                        {formatCurrency(dispute.expectedAmount - dispute.actualAmount)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            {pendingDisputes.map((dispute) => (
              <Card key={dispute.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openDisputeDetail(dispute)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={dispute.employeeAvatar} alt={dispute.employeeName} />
                        <AvatarFallback>{dispute.employeeName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold">{dispute.title}</h3>
                          {getPriorityBadge(dispute.priority)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {dispute.employeeName} • {dispute.employeeId} • {dispute.payPeriod}
                        </p>
                        <p className="text-sm line-clamp-2">{dispute.description}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="in-review" className="space-y-4">
            {inReviewDisputes.map((dispute) => (
              <Card key={dispute.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openDisputeDetail(dispute)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={dispute.employeeAvatar} alt={dispute.employeeName} />
                        <AvatarFallback>{dispute.employeeName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold">{dispute.title}</h3>
                          <Badge className="bg-blue-100 text-blue-800">In Review</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {dispute.employeeName} • {dispute.assignedTo}
                        </p>
                        <p className="text-sm line-clamp-2">{dispute.description}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="resolved" className="space-y-4">
            {resolvedDisputes.map((dispute) => (
              <Card key={dispute.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openDisputeDetail(dispute)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={dispute.employeeAvatar} alt={dispute.employeeName} />
                        <AvatarFallback>{dispute.employeeName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold">{dispute.title}</h3>
                          <Badge className="bg-green-100 text-green-800">Resolved</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Resolved on {dispute.resolvedDate}
                        </p>
                        {dispute.resolution && (
                          <p className="text-sm bg-green-50 p-2 rounded border-l-2 border-green-200">
                            {dispute.resolution}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </DialogContent>

      {/* Dispute Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedDispute && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  {selectedDispute.title}
                </DialogTitle>
                <DialogDescription>
                  Dispute ID: {selectedDispute.id} • Created on {selectedDispute.createdDate}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Employee and Dispute Info */}
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Employee Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={selectedDispute.employeeAvatar} alt={selectedDispute.employeeName} />
                          <AvatarFallback>{selectedDispute.employeeName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{selectedDispute.employeeName}</p>
                          <p className="text-sm text-muted-foreground">{selectedDispute.employeeId}</p>
                        </div>
                      </div>
                      <div className="text-sm">
                        <p><span className="text-muted-foreground">Pay Period:</span> {selectedDispute.payPeriod}</p>
                        <p><span className="text-muted-foreground">Category:</span> {selectedDispute.category}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Dispute Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(selectedDispute.status)}
                        {getPriorityBadge(selectedDispute.priority)}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="status">Update Status</Label>
                        <Select 
                          value={selectedDispute.status} 
                          onValueChange={(value) => handleStatusChange(selectedDispute.id, value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="in-review">In Review</SelectItem>
                            <SelectItem value="resolved">Resolved</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Financial Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Financial Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Expected Amount</p>
                        <p className="text-lg font-semibold text-green-600">{formatCurrency(selectedDispute.expectedAmount)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Actual Amount</p>
                        <p className="text-lg font-semibold">{formatCurrency(selectedDispute.actualAmount)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Difference</p>
                        <p className="text-lg font-semibold text-red-600">
                          {formatCurrency(selectedDispute.expectedAmount - selectedDispute.actualAmount)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Description */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Dispute Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{selectedDispute.description}</p>
                  </CardContent>
                </Card>

                {/* Comments */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Comments & Communication</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4 max-h-60 overflow-y-auto">
                      {selectedDispute.comments.map((comment) => (
                        <div key={comment.id} className={`p-3 rounded-lg ${comment.role === 'HR' ? 'bg-blue-50 ml-8' : 'bg-gray-50 mr-8'}`}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm">{comment.author}</span>
                              <Badge variant="outline" className="text-xs">{comment.role}</Badge>
                              {comment.isInternal && <Badge variant="secondary" className="text-xs">Internal</Badge>}
                            </div>
                            <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                          </div>
                          <p className="text-sm">{comment.message}</p>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <Label htmlFor="comment">Add Comment</Label>
                      <Textarea
                        id="comment"
                        placeholder="Add a comment or response..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={3}
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="internal"
                            checked={isInternal}
                            onChange={(e) => setIsInternal(e.target.checked)}
                            className="rounded"
                          />
                          <Label htmlFor="internal" className="text-sm">Internal comment (not visible to employee)</Label>
                        </div>
                        <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                          Add Comment
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Dialog>
  );
}