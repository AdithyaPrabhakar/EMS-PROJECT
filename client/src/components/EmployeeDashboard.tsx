import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { 
  User, 
  Download, 
  Eye, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  FileText,
  DollarSign,
  Calendar,
  TrendingUp
} from 'lucide-react';

// Mock data for demonstration
const mockEmployee = {
  id: "EMP001",
  name: "Adithya Kumar",
  email: "adithya.kumar@company.com",
  department: "Engineering",
  position: "Senior Software Developer",
  joiningDate: "2022-03-15",
  avatar: "/api/placeholder/150/150"
};

const mockDisputes = [
  {
    id: 1,
    title: "Overtime Hours Not Calculated",
    description: "My overtime hours for last week were not included in the salary calculation",
    status: "pending",
    createdDate: "2024-12-15",
    category: "overtime"
  },
  {
    id: 2,
    title: "Tax Deduction Mismatch",
    description: "The tax deduction seems higher than expected based on my salary bracket",
    status: "resolved",
    createdDate: "2024-11-28",
    category: "tax",
    resolvedDate: "2024-12-02"
  }
];

interface PayslipData {
  id: number;
  month: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: string;
  generatedDate: string;
  employeeName: string;
  employeeId: string;
  department: string;
  position: string;
}

interface EmployeeDashboardProps {
  onViewPayslip?: (payslipId: number) => void;
  onRaiseDispute?: () => void;
  payslips?: PayslipData[];
}

export function EmployeeDashboard({ onViewPayslip, onRaiseDispute, payslips = [] }: EmployeeDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processed':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Processed</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'resolved':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Resolved</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const currentSalary = payslips[0]?.netSalary || 91500;
  const ytdEarnings = payslips.reduce((total, payslip) => total + payslip.netSalary, 0) || 1098000;
  const pendingDisputes = mockDisputes.filter(d => d.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={mockEmployee.avatar} alt={mockEmployee.name} />
                <AvatarFallback>AK</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl">{mockEmployee.name}</h1>
                <p className="text-muted-foreground">{mockEmployee.position} • {mockEmployee.department}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Employee ID</p>
              <p>{mockEmployee.id}</p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="payslips">Payslips</TabsTrigger>
            <TabsTrigger value="disputes">Disputes</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Current Salary</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{formatCurrency(currentSalary)}</div>
                  <p className="text-xs text-muted-foreground">Net pay for December</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">YTD Earnings</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{formatCurrency(ytdEarnings)}</div>
                  <p className="text-xs text-muted-foreground">January - December 2024</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Pending Disputes</CardTitle>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{pendingDisputes}</div>
                  <p className="text-xs text-muted-foreground">Requires attention</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Payslips</CardTitle>
                  <CardDescription>Your latest salary statements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {payslips.slice(0, 3).map((payslip) => (
                    <div key={payslip.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p>{payslip.month}</p>
                        <p className="text-sm text-muted-foreground">Net: {formatCurrency(payslip.netSalary)}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(payslip.status)}
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onViewPayslip?.(payslip.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest updates on your payroll</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-sm">December 2024 payslip generated</p>
                      <p className="text-xs text-muted-foreground">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="text-sm">Tax deduction dispute resolved</p>
                      <p className="text-xs text-muted-foreground">1 week ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="text-sm">New dispute raised for overtime calculation</p>
                      <p className="text-xs text-muted-foreground">2 weeks ago</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Payslips Tab */}
          <TabsContent value="payslips" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl">Payslip History</h2>
                <p className="text-muted-foreground">View and download your salary statements</p>
              </div>
            </div>

            <div className="space-y-4">
              {payslips.map((payslip) => (
                <Card key={payslip.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3>{payslip.month}</h3>
                          <p className="text-sm text-muted-foreground">Generated on {payslip.generatedDate}</p>
                        </div>
                      </div>
                      
                      <div className="text-right space-y-1">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Basic Salary</p>
                            <p>{formatCurrency(payslip.basicSalary)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Allowances</p>
                            <p className="text-green-600">+{formatCurrency(payslip.allowances)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Deductions</p>
                            <p className="text-red-600">-{formatCurrency(payslip.deductions)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Net Salary</p>
                            <p className="text-lg">{formatCurrency(payslip.netSalary)}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {getStatusBadge(payslip.status)}
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onViewPayslip?.(payslip.id)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Disputes Tab */}
          <TabsContent value="disputes" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl">Payroll Disputes</h2>
                <p className="text-muted-foreground">Raise and track payroll-related issues</p>
              </div>
              <Button onClick={onRaiseDispute}>
                <AlertCircle className="h-4 w-4 mr-2" />
                Raise New Dispute
              </Button>
            </div>

            <div className="space-y-4">
              {mockDisputes.map((dispute) => (
                <Card key={dispute.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h3>{dispute.title}</h3>
                          {getStatusBadge(dispute.status)}
                        </div>
                        <p className="text-sm text-muted-foreground">{dispute.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>Created: {dispute.createdDate}</span>
                          {dispute.resolvedDate && <span>Resolved: {dispute.resolvedDate}</span>}
                          <Badge variant="outline" className="capitalize">{dispute.category}</Badge>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">View Details</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Employee Profile</CardTitle>
                <CardDescription>Your personal and employment information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-6">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={mockEmployee.avatar} alt={mockEmployee.name} />
                    <AvatarFallback className="text-lg">AK</AvatarFallback>
                  </Avatar>
                  <Button variant="outline">Change Photo</Button>
                </div>

                <Separator />

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="text-lg">Personal Information</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-muted-foreground">Full Name</label>
                        <p>{mockEmployee.name}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Email Address</label>
                        <p>{mockEmployee.email}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Employee ID</label>
                        <p>{mockEmployee.id}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg">Employment Details</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-muted-foreground">Department</label>
                        <p>{mockEmployee.department}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Position</label>
                        <p>{mockEmployee.position}</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Joining Date</label>
                        <p>{mockEmployee.joiningDate}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex space-x-2">
                  <Button>Update Profile</Button>
                  <Button variant="outline">Change Password</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}