const mongoose = require("mongoose");

const PayslipSchema = new mongoose.Schema({
  employeeRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  employeeId: { type: String, required: true },
  name: { type: String, required: true },
  payPeriod: { type: String, required: true }, // e.g. "08-2025"
  components: {
    basic: { type: Number, required: true },
    hra: { type: Number, required: true },
    allowances: { type: Number, required: true },
    deductions: { type: Number, required: true }
  },
  totals: {
    grossSalary: { type: Number, required: true },
    netSalary: { type: Number, required: true }
  },
  status: { type: String, default: "Processed" },
  generatedAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model("Payslip", PayslipSchema, "payslips");