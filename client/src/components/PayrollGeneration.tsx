import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  DollarSign, 
  Play, 
  Download, 
  Calendar, 
  Users,
  Building,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  Calculator
} from 'lucide-react';

// Mock payroll data
const mockPayrollHistory = [
  {
    id: 'PAY001',
    month: 'December 2024',
    totalEmployees: 247,
    totalAmount: 2650000,
    status: 'completed',
    generatedDate: '2024-12-31',
    processedBy: 'HR Admin',
    departments: {
      'Engineering': { employees: 89, amount: 1068000 },
      'Sales': { employees: 45, amount: 337500 },
      'Marketing': { employees: 32, amount: 217600 },
      'HR': { employees: 18, amount: 129600 },
      'Finance': { employees: 24, amount: 204000 },
      'Operations': { employees: 39, amount: 253500 }
    }
  },
  {
    id: 'PAY002',
    month: 'November 2024',
    totalEmployees: 245,
    totalAmount: 2587500,
    status: 'completed',
    generatedDate: '2024-11-30',
    processedBy: 'HR Admin',
    departments: {
      'Engineering': { employees: 87, amount: 1043500 },
      'Sales': { employees: 44, amount: 330000 },
      'Marketing': { employees: 31, amount: 211100 },
      'HR': { employees: 18, amount: 129600 },
      'Finance': { employees: 24, amount: 204000 },
      'Operations': { employees: 41, amount: 273000 }
    }
  }
];

const mockEmployeePayroll = [
  {
    id: 'EMP001',
    name: 'Adithya Kumar',
    department: 'Engineering',
    basicSalary: 75000,
    allowances: 25000,
    deductions: 8500,
    netSalary: 91500,
    status: 'calculated'
  },
  {
    id: 'EMP002',
    name: 'Ananya Sharma',
    department: 'Engineering',
    basicSalary: 65000,
    allowances: 20000,
    deductions: 7500,
    netSalary: 77500,
    status: 'calculated'
  },
  {
    id: 'EMP003',
    name: 'Rajesh Patel',
    department: 'Sales',
    basicSalary: 70000,
    allowances: 22000,
    deductions: 8000,
    netSalary: 84000,
    status: 'calculated'
  }
];

interface PayrollGenerationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PayrollGeneration({ open, onOpenChange }: PayrollGenerationProps) {
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [payrollInProgress, setPayrollInProgress] = useState(false);
  const [payrollProgress, setPayrollProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [generatedPayroll, setGeneratedPayroll] = useState<any[]>([]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>;
      case 'calculated':
        return <Badge className="bg-yellow-100 text-yellow-800">Calculated</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const startPayrollGeneration = async () => {
    setPayrollInProgress(true);
    setPayrollProgress(0);
    setCurrentStep('Initializing...');

    // Simulate payroll generation process
    const steps = [
      { step: 'Fetching employee data...', progress: 20 },
      { step: 'Calculating basic salaries...', progress: 40 },
      { step: 'Processing allowances...', progress: 60 },
      { step: 'Calculating deductions...', progress: 80 },
      { step: 'Generating payslips...', progress: 90 },
      { step: 'Finalizing payroll...', progress: 100 }
    ];

    for (const { step, progress } of steps) {
      setCurrentStep(step);
      setPayrollProgress(progress);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    setGeneratedPayroll(mockEmployeePayroll);
    setCurrentStep('Payroll generation completed!');
    setTimeout(() => {
      setPayrollInProgress(false);
    }, 1000);
  };

  const departments = ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Payroll Generation & Management
          </DialogTitle>
          <DialogDescription>
            Generate monthly payroll for employees and manage payroll history
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="generate" className="space-y-6">
          <TabsList>
            <TabsTrigger value="generate">Generate Payroll</TabsTrigger>
            <TabsTrigger value="history">Payroll History</TabsTrigger>
          </TabsList>

          {/* Generate Payroll Tab */}
          <TabsContent value="generate" className="space-y-6">
            {!payrollInProgress && generatedPayroll.length === 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Generate New Payroll</CardTitle>
                  <CardDescription>
                    Select the month and department to generate payroll
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="month">Select Month *</Label>
                      <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select payroll month" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2025-01">January 2025</SelectItem>
                          <SelectItem value="2024-12">December 2024</SelectItem>
                          <SelectItem value="2024-11">November 2024</SelectItem>
                          <SelectItem value="2024-10">October 2024</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Departments</SelectItem>
                          {departments.map(dept => (
                            <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center pt-4">
                    <Button 
                      onClick={startPayrollGeneration} 
                      disabled={!selectedMonth}
                      className="w-48"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Generate Payroll
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {payrollInProgress && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 animate-spin" />
                    Processing Payroll
                  </CardTitle>
                  <CardDescription>
                    Generating payroll for {selectedMonth} - {selectedDepartment === 'all' ? 'All Departments' : selectedDepartment}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{currentStep}</span>
                      <span>{payrollProgress}%</span>
                    </div>
                    <Progress value={payrollProgress} className="w-full" />
                  </div>
                </CardContent>
              </Card>
            )}

            {generatedPayroll.length > 0 && !payrollInProgress && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Payroll Generated Successfully
                    </CardTitle>
                    <CardDescription>
                      Payroll for {selectedMonth} has been calculated for {generatedPayroll.length} employees
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center p-4 border rounded-lg">
                        <Users className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                        <p className="text-2xl font-bold">{generatedPayroll.length}</p>
                        <p className="text-sm text-muted-foreground">Employees</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <DollarSign className="h-8 w-8 mx-auto text-green-600 mb-2" />
                        <p className="text-2xl font-bold">{formatCurrency(generatedPayroll.reduce((sum, emp) => sum + emp.netSalary, 0))}</p>
                        <p className="text-sm text-muted-foreground">Total Payroll</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <Calculator className="h-8 w-8 mx-auto text-purple-600 mb-2" />
                        <p className="text-2xl font-bold">{formatCurrency(generatedPayroll.reduce((sum, emp) => sum + emp.netSalary, 0) / generatedPayroll.length)}</p>
                        <p className="text-sm text-muted-foreground">Average Salary</p>
                      </div>
                    </div>

                    <div className="flex justify-center space-x-4 mt-6">
                      <Button>
                        <Download className="h-4 w-4 mr-2" />
                        Download Payslips
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Export Summary
                      </Button>
                      <Button variant="outline" onClick={() => setGeneratedPayroll([])}>
                        Generate New Payroll
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Employee Payroll Details</CardTitle>
                    <CardDescription>Review individual employee calculations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Employee</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Basic Salary</TableHead>
                          <TableHead>Allowances</TableHead>
                          <TableHead>Deductions</TableHead>
                          <TableHead>Net Salary</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {generatedPayroll.map((employee) => (
                          <TableRow key={employee.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{employee.name}</p>
                                <p className="text-sm text-muted-foreground">{employee.id}</p>
                              </div>
                            </TableCell>
                            <TableCell>{employee.department}</TableCell>
                            <TableCell>{formatCurrency(employee.basicSalary)}</TableCell>
                            <TableCell className="text-green-600">+{formatCurrency(employee.allowances)}</TableCell>
                            <TableCell className="text-red-600">-{formatCurrency(employee.deductions)}</TableCell>
                            <TableCell className="font-semibold">{formatCurrency(employee.netSalary)}</TableCell>
                            <TableCell>{getStatusBadge(employee.status)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Payroll History Tab */}
          <TabsContent value="history" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Payroll History</h3>
                <p className="text-sm text-muted-foreground">Previous payroll generations and records</p>
              </div>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export All
              </Button>
            </div>

            <div className="space-y-4">
              {mockPayrollHistory.map((payroll) => (
                <Card key={payroll.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <Calendar className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{payroll.month}</h3>
                          <p className="text-sm text-muted-foreground">
                            Generated on {payroll.generatedDate} by {payroll.processedBy}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(payroll.status)}
                        <p className="text-sm text-muted-foreground mt-1">ID: {payroll.id}</p>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 mb-4">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Users className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm">Total Employees</span>
                        </div>
                        <span className="font-semibold">{payroll.totalEmployees}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-5 w-5 text-muted-foreground" />
                          <span className="text-sm">Total Amount</span>
                        </div>
                        <span className="font-semibold">{formatCurrency(payroll.totalAmount)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Department Breakdown:</h4>
                      <div className="grid gap-2 md:grid-cols-3">
                        {Object.entries(payroll.departments).map(([dept, data]: [string, any]) => (
                          <div key={dept} className="flex items-center justify-between p-2 border rounded text-sm">
                            <div className="flex items-center space-x-2">
                              <Building className="h-4 w-4 text-muted-foreground" />
                              <span>{dept}</span>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">{formatCurrency(data.amount)}</p>
                              <p className="text-xs text-muted-foreground">{data.employees} emp</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2 mt-4">
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}