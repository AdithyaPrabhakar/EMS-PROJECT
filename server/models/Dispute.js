const mongoose = require("mongoose");

const DisputeSchema = new mongoose.Schema(
  {
    employeeId: { type: String, required: true }, // e.g. "ITDEV001"
    payslipId: { type: mongoose.Schema.Types.ObjectId, ref: "Payslip", required: true },
    payPeriod: { type: String, required: true }, // e.g. "09-2025"
    reason: { type: String, required: true },
    details: { type: String },
    status: {
      type: String,
      enum: ["Pending", "In Review", "Resolved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Dispute", DisputeSchema);