const mongoose = require("mongoose");

const PayslipSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  payPeriod: { type: String, required: true },   // e.g., "Sep-2025"
  earnings: {
    basic: { type: Number, required: true },
    hra: { type: Number, required: true },
    otherAllowance: { type: Number, default: 0 }
  },
  deductions: {
    pf: { type: Number, default: 0 },
    incomeTax: { type: Number, default: 0 },
    otherDeductions: { type: Number, default: 0 }
  },
  netSalary: { type: Number, required: true }
}, { timestamps: true });

const Payslip = mongoose.model("Payslip", PayslipSchema);
module.exports = Payslip;