import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { AlertCircle, Upload } from 'lucide-react';

interface DisputeFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DisputeForm({ open, onOpenChange }: DisputeFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    month: '',
    description: '',
    expectedAmount: '',
    actualAmount: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Dispute submitted:', formData);
    onOpenChange(false);
    // Reset form
    setFormData({
    setFormData({
      title: '',
      category: '',
      month: '',
      description: '',
      expectedAmount: '',
      actualAmount: ''
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-500" />
            Raise Payroll Dispute
          </DialogTitle>
          <DialogDescription>
            Submit a dispute regarding your payroll calculation. Please provide detailed information to help us resolve the issue quickly.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Dispute Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Overtime hours not calculated"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select dispute category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="salary">Basic Salary</SelectItem>
                  <SelectItem value="overtime">Overtime Hours</SelectItem>
                  <SelectItem value="allowances">Allowances</SelectItem>
                  <SelectItem value="deductions">Deductions</SelectItem>
                  <SelectItem value="tax">Tax Calculation</SelectItem>
                  <SelectItem value="bonus">Bonus/Incentives</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="month">Affected Pay Period *</Label>
            <Select value={formData.month} onValueChange={(value) => handleInputChange('month', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select pay period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024-12">December 2024</SelectItem>
                <SelectItem value="2024-11">November 2024</SelectItem>
                <SelectItem value="2024-10">October 2024</SelectItem>
                <SelectItem value="2024-09">September 2024</SelectItem>
                <SelectItem value="2024-08">August 2024</SelectItem>
                <SelectItem value="2024-07">July 2024</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="expected">Expected Amount (₹)</Label>
              <Input
                id="expected"
                type="number"
                placeholder="Enter expected amount"
                value={formData.expectedAmount}
                onChange={(e) => handleInputChange('expectedAmount', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="actual">Actual Amount (₹)</Label>
              <Input
                id="actual"
                type="number"
                placeholder="Enter actual amount received"
                value={formData.actualAmount}
                onChange={(e) => handleInputChange('actualAmount', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Detailed Description *</Label>
            <Textarea
              id="description"
              placeholder="Please provide a detailed description of the issue, including any supporting information..."
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              required
            />
          </div>

          <Card className="border-dashed">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Supporting Documents (Optional)
              </CardTitle>
              <CardDescription className="text-xs">
                Upload any relevant documents such as timesheets, emails, or calculations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-gray-300 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">PDF, PNG, JPG up to 10MB</p>
              </div>
            </CardContent>
          </Card>

          <DialogFooter className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Submit Dispute
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}