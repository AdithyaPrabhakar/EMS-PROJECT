import React, { useState, useEffect } from "react";
import axios from "axios";
import "./RaiseDisputeForm.css";
const commonReasons = [
  "Incorrect Basic Salary",
  "Missing Allowances",
  "Wrong Deductions",
  "Overtime Pay Missing",
  "Bonus/Incentive Issues",
  "Tax Calculation Error",
  "Other"
];

const RaiseDisputeForm = ({ user, onClose, onDisputeRaised }) => {
  const [payslips, setPayslips] = useState([]);
  const [selectedPayslip, setSelectedPayslip] = useState("");
  const [reason, setReason] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [payslipsLoading, setPayslipsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch employee's payslips
  useEffect(() => {
    const fetchPayslips = async () => {
      try {
        setPayslipsLoading(true);
        const response = await axios.get(`http://localhost:3001/payslips/${user.employeeId}`, {
          withCredentials: true,
        });
        setPayslips(response.data);
      } catch (err) {
        console.error("Error fetching payslips:", err);
        setError("Failed to load payslips");
      } finally {
        setPayslipsLoading(false);
      }
    };

    if (user?.employeeId) {
      fetchPayslips();
    }
  }, [user.employeeId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedPayslip || (!reason && !customReason)) {
      setError("Please select a payslip and provide a reason for the dispute.");
      return;
    }

    const selectedPayslipData = payslips.find(p => p._id === selectedPayslip);
    if (!selectedPayslipData) {
      setError("Invalid payslip selection.");
      return;
    }

    const finalReason = reason === "Other" ? customReason : reason;

    try {
      setLoading(true);
      setError("");

      const disputeData = {
        employeeId: user.employeeId,
        payslipId: selectedPayslip,
        payPeriod: selectedPayslipData.payPeriod,
        reason: finalReason,
        details: details.trim() || undefined,
      };

      const response = await axios.post("http://localhost:3001/api/disputes", disputeData, {
        withCredentials: true,
      });

      onDisputeRaised(response.data.dispute);
      
      // Show success message
      alert("Dispute raised successfully!");
      
    } catch (err) {
      console.error("Error raising dispute:", err);
      setError(err.response?.data?.error || "Failed to raise dispute. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);

  return (
    <div className="raise-dispute-form">
      <div className="form-header">
        <h3 className="form-title">Raise Payslip Dispute</h3>
        <button
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="dispute-form">
        {/* Payslip Selection */}
        <div className="form-group">
          <label className="form-label">Select Payslip Period *</label>
          {payslipsLoading ? (
            <div className="loading-small">Loading payslips...</div>
          ) : payslips.length === 0 ? (
            <div className="no-payslips">
              No payslips found for your account.
            </div>
          ) : (
            <select
              className="form-select"
              value={selectedPayslip}
              onChange={(e) => setSelectedPayslip(e.target.value)}
              required
            >
              <option value="">Choose a payslip period...</option>
              {payslips.map((payslip) => (
                <option key={payslip._id} value={payslip._id}>
                  {payslip.payPeriod} - Net Salary: {formatCurrency(payslip.netSalary)}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Reason Selection */}
        <div className="form-group">
          <label className="form-label">Reason for Dispute *</label>
          <select
            className="form-select"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          >
            <option value="">Select a reason...</option>
            {commonReasons.map((reasonOption) => (
              <option key={reasonOption} value={reasonOption}>
                {reasonOption}
              </option>
            ))}
          </select>
        </div>

        {/* Custom Reason Input */}
        {reason === "Other" && (
          <div className="form-group">
            <label className="form-label">Custom Reason *</label>
            <input
              type="text"
              className="form-input"
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              placeholder="Please specify your reason..."
              required
              maxLength={100}
            />
          </div>
        )}

        {/* Details */}
        <div className="form-group">
          <label className="form-label">Additional Details</label>
          <textarea
            className="form-textarea"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Provide additional details about your dispute (optional)..."
            rows={4}
            maxLength={500}
          />
          <small className="form-help">
            {details.length}/500 characters
          </small>
        </div>

        {/* Selected Payslip Preview */}
        {selectedPayslip && (
          <div className="payslip-preview">
            <h4>Selected Payslip Details:</h4>
            {(() => {
              const selected = payslips.find(p => p._id === selectedPayslip);
              return selected ? (
                <div className="payslip-details">
                  <div className="payslip-row">
                    <span>Pay Period:</span>
                    <span>{selected.payPeriod}</span>
                  </div>
                  <div className="payslip-row">
                    <span>Basic Salary:</span>
                    <span>{formatCurrency(selected.basicSalary)}</span>
                  </div>
                  <div className="payslip-row">
                    <span>Allowances:</span>
                    <span>{formatCurrency(selected.allowances)}</span>
                  </div>
                  <div className="payslip-row">
                    <span>Deductions:</span>
                    <span>{formatCurrency(selected.deductions)}</span>
                  </div>
                  <div className="payslip-row total">
                    <span>Net Salary:</span>
                    <span>{formatCurrency(selected.netSalary)}</span>
                  </div>
                </div>
              ) : null;
            })()}
          </div>
        )}

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="button"
            className="button-secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="button-primary"
            disabled={loading || payslipsLoading}
          >
            {loading ? "Raising Dispute..." : "Raise Dispute"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RaiseDisputeForm;