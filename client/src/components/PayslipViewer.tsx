import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { Download, Printer, QrCode } from 'lucide-react';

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

interface PayslipViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payslip: PayslipData | null;
}

export function PayslipViewer({ open, onOpenChange, payslip }: PayslipViewerProps) {
  if (!payslip) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const mockDetailed = {
    ...payslip,
    allowancesBreakdown: {
      hra: 15000,
      transport: 3000,
      medical: 2000,
      special: 5000
    },
    deductionsBreakdown: {
      pf: 3000,
      insurance: 1500,
      tax: 4000
    },
    companyDetails: {
      name: "Tech Solutions Pvt Ltd",
      address: "123 Business Park, Tech City, TC 12345",
      pan: "ABCDE1234F"
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Payslip - {payslip.month}</DialogTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold">{mockDetailed.companyDetails.name}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{mockDetailed.companyDetails.address}</p>
                  <p className="text-sm text-muted-foreground">PAN: {mockDetailed.companyDetails.pan}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <QrCode className="h-8 w-8" />
                    <div>
                      <p className="text-xs text-muted-foreground">Verification Code</p>
                      <p className="text-sm font-mono">PS-{payslip.id}-{payslip.month.replace(' ', '')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Details */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Employee Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span className="font-medium">{payslip.employeeName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Employee ID:</span>
                    <span className="font-medium">{payslip.employeeId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Department:</span>
                    <span className="font-medium">{payslip.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Designation:</span>
                    <span className="font-medium">{payslip.position}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Pay Period</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Month:</span>
                    <span className="font-medium">{payslip.month}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Generated Date:</span>
                    <span className="font-medium">{payslip.generatedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Working Days:</span>
                    <span className="font-medium">22</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Days Present:</span>
                    <span className="font-medium">22</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Salary Details */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Earnings */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 text-green-700">Earnings</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Basic Salary:</span>
                    <span className="font-medium">{formatCurrency(payslip.basicSalary)}</span>
                  </div>
                  <Separator />
                  <div className="font-medium text-muted-foreground mb-2">Allowances:</div>
                  <div className="flex justify-between pl-4">
                    <span>HRA:</span>
                    <span>{formatCurrency(mockDetailed.allowancesBreakdown.hra)}</span>
                  </div>
                  <div className="flex justify-between pl-4">
                    <span>Transport:</span>
                    <span>{formatCurrency(mockDetailed.allowancesBreakdown.transport)}</span>
                  </div>
                  <div className="flex justify-between pl-4">
                    <span>Medical:</span>
                    <span>{formatCurrency(mockDetailed.allowancesBreakdown.medical)}</span>
                  </div>
                  <div className="flex justify-between pl-4">
                    <span>Special:</span>
                    <span>{formatCurrency(mockDetailed.allowancesBreakdown.special)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total Earnings:</span>
                    <span className="text-green-700">{formatCurrency(payslip.basicSalary + payslip.allowances)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Deductions */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 text-red-700">Deductions</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Provident Fund:</span>
                    <span className="font-medium">{formatCurrency(mockDetailed.deductionsBreakdown.pf)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Insurance:</span>
                    <span className="font-medium">{formatCurrency(mockDetailed.deductionsBreakdown.insurance)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Income Tax:</span>
                    <span className="font-medium">{formatCurrency(mockDetailed.deductionsBreakdown.tax)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total Deductions:</span>
                    <span className="text-red-700">{formatCurrency(payslip.deductions)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Net Salary */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold text-blue-900">Net Salary</h3>
                  <p className="text-sm text-blue-700">Amount to be credited to your account</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-900">{formatCurrency(payslip.netSalary)}</p>
                  <p className="text-sm text-blue-700">for {payslip.month}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center text-xs text-muted-foreground border-t pt-4">
            <p>This is a computer-generated payslip and does not require a signature.</p>
            <p className="mt-1">For any queries, please contact HR at hr@techsolutions.com</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}