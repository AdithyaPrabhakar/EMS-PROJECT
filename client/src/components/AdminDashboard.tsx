import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Users, 
  DollarSign, 
  AlertCircle, 
  TrendingUp,
  Building,
  FileText,
  BarChart3,
  UserPlus,
  Settings,
  Download
} from 'lucide-react';

// Mock data for admin dashboard
const mockCompanyStats = {
  totalEmployees: 247,
  totalPayroll: 2650000,
  pendingDisputes: 12,
  averageSalary: 85000,
  departmentCount: 8,
  payrollsGenerated: 234
};

const mockDepartments = [
  { name: 'Engineering', employees: 89, avgSalary: 120000, totalPayroll: 1068000 },
  { name: 'Sales', employees: 45, avgSalary: 75000, totalPayroll: 337500 },
  { name: 'Marketing', employees: 32, avgSalary: 68000, totalPayroll: 217600 },
  { name: 'HR', employees: 18, avgSalary: 72000, totalPayroll: 129600 },
  { name: 'Finance', employees: 24, avgSalary: 85000, totalPayroll: 204000 },
  { name: 'Operations', employees: 39, avgSalary: 65000, totalPayroll: 253500 }
];

const mockRecentActivity = [
  {
    id: 1,
    type: 'payroll',
    message: 'December 2024 payroll generated for Engineering department',
    timestamp: '2 hours ago',
    user: 'System'
  },
  {
    id: 2,
    type: 'dispute',
    message: 'New dispute raised by Adithya Kumar (EMP001)',
    timestamp: '4 hours ago',
    user: 'Adithya Kumar'
  },
  {
    id: 3,
    type: 'employee',
    message: 'New employee added: Sarah Johnson (EMP248)',
    timestamp: '1 day ago',
    user: 'HR Admin'
  },
  {
    id: 4,
    type: 'dispute',
    message: 'Dispute resolved for Priya Sharma (EMP045)',
    timestamp: '2 days ago',
    user: 'HR Admin'
  }
];

interface AdminDashboardProps {
  onManageEmployees?: () => void;
  onManageDisputes?: () => void;
  onGeneratePayroll?: () => void;
  onViewAnalytics?: () => void;
}

export function AdminDashboard({ 
  onManageEmployees, 
  onManageDisputes, 
  onGeneratePayroll, 
  onViewAnalytics 
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'payroll':
        return <DollarSign className="h-4 w-4 text-green-500" />;
      case 'dispute':
        return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'employee':
        return <Users className="h-4 w-4 text-blue-500" />;
      default:
        return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl">Admin Dashboard</h1>
              <p className="text-muted-foreground">Payroll Management System</p>
            </div>
            <div className="flex items-center space-x-2">
              <Avatar className="w-10 h-10">
                <AvatarImage src="/api/placeholder/40/40" alt="Admin" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="text-sm">HR Admin</p>
                <p className="text-xs text-muted-foreground">admin@company.com</p>
              </div>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="payroll">Payroll</TabsTrigger>
            <TabsTrigger value="disputes">Disputes</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Total Employees</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{mockCompanyStats.totalEmployees}</div>
                  <p className="text-xs text-muted-foreground">Active workforce</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Monthly Payroll</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{formatCurrency(mockCompanyStats.totalPayroll)}</div>
                  <p className="text-xs text-muted-foreground">December 2024</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Pending Disputes</CardTitle>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{mockCompanyStats.pendingDisputes}</div>
                  <p className="text-xs text-muted-foreground">Require attention</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Average Salary</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{formatCurrency(mockCompanyStats.averageSalary)}</div>
                  <p className="text-xs text-muted-foreground">Company average</p>
                </CardContent>
              </Card>
            </div>

            {/* Department Overview & Recent Activity */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Department Overview</CardTitle>
                  <CardDescription>Employee count and payroll by department</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockDepartments.map((dept) => (
                    <div key={dept.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <Building className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{dept.name}</p>
                          <p className="text-sm text-muted-foreground">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-muted-foreground">Avg: {formatCurrency(dept.avgSalary)}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest system updates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockRecentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1">
                        <p className="text-sm">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common administrative tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Button onClick={onManageEmployees} className="h-20 flex-col">
                    <UserPlus className="h-6 w-6 mb-2" />
                    Manage Employees
                  </Button>
                  <Button onClick={onGeneratePayroll} variant="outline" className="h-20 flex-col">
                    <DollarSign className="h-6 w-6 mb-2" />
                    Generate Payroll
                  </Button>
                  <Button onClick={onManageDisputes} variant="outline" className="h-20 flex-col">
                    <AlertCircle className="h-6 w-6 mb-2" />
                    Manage Disputes
                  </Button>
                  <Button onClick={onViewAnalytics} variant="outline" className="h-20 flex-col">
                    <BarChart3 className="h-6 w-6 mb-2" />
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Employees Tab */}
          <TabsContent value="employees" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl">Employee Management</h2>
                <p className="text-muted-foreground">Add, edit, and manage employee records</p>
              </div>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Add Employee
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg mb-2">Employee Management</h3>
                  <p className="text-muted-foreground mb-4">
                    This section will contain employee CRUD operations, bulk imports, and management tools.
                  </p>
                  <Button onClick={onManageEmployees}>
                    Open Employee Management
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payroll Tab */}
          <TabsContent value="payroll" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl">Payroll Management</h2>
                <p className="text-muted-foreground">Generate and manage employee payrolls</p>
              </div>
              <Button>
                <DollarSign className="h-4 w-4 mr-2" />
                Generate Payroll
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <DollarSign className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg mb-2">Payroll Generation</h3>
                  <p className="text-muted-foreground mb-4">
                    Calculate salaries, generate payslips, and manage payroll for all departments.
                  </p>
                  <Button onClick={onGeneratePayroll}>
                    Open Payroll Management
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Disputes Tab */}
          <TabsContent value="disputes" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl">Dispute Management</h2>
                <p className="text-muted-foreground">Review and resolve employee payroll disputes</p>
              </div>
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                {mockCompanyStats.pendingDisputes} Pending
              </Badge>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg mb-2">Dispute Resolution</h3>
                  <p className="text-muted-foreground mb-4">
                    Review employee disputes, add comments, and resolve payroll issues.
                  </p>
                  <Button onClick={onManageDisputes}>
                    Open Dispute Management
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl">Analytics & Reports</h2>
                <p className="text-muted-foreground">Payroll insights and department analytics</p>
              </div>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg mb-2">Payroll Analytics</h3>
                  <p className="text-muted-foreground mb-4">
                    Interactive charts, department comparisons, and detailed payroll reports.
                  </p>
                  <Button onClick={onViewAnalytics}>
                    Open Analytics Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}