import React, { useState, useEffect } from "react";
import axios from "axios";
import RaiseDisputeForm from "./RaiseDisputeForm";

const getStatusBadge = (status) => {
  let badgeClass = "";
  let badgeText = "";

  switch (status) {
    case "Resolved":
      badgeClass = "badge-resolved";
      badgeText = "Resolved";
      break;
    case "Pending":
      badgeClass = "badge-pending";
      badgeText = "Pending";
      break;
    case "In Review":
      badgeClass = "badge-in-progress";
      badgeText = "In Review";
      break;
    case "Rejected":
      badgeClass = "badge-rejected";
      badgeText = "Rejected";
      break;
    default:
      badgeClass = "badge-pending";
      badgeText = status;
  }
  return <div className={`badge ${badgeClass}`}>{badgeText}</div>;
};

const Dispute = ({ user }) => {
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRaiseForm, setShowRaiseForm] = useState(false);
  const [error, setError] = useState("");

  // Fetch disputes for the employee
  useEffect(() => {
    const fetchDisputes = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:3001/api/disputes/${user.employeeId}`, {
          withCredentials: true,
        });
        setDisputes(response.data);
      } catch (err) {
        console.error("Error fetching disputes:", err);
        setError("Failed to load disputes");
      } finally {
        setLoading(false);
      }
    };

    if (user?.employeeId) {
      fetchDisputes();
    }
  }, [user.employeeId]);

  const handleDisputeRaised = (newDispute) => {
    setDisputes(prev => [newDispute, ...prev]);
    setShowRaiseForm(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading disputes...</div>;
  }

  return (
    <div className="tab-content">
      {/* Header with Raise Dispute Button */}
      <div className="disputes-header">
        <div>
          <h2 className="disputes-title">Payslip Disputes</h2>
          <p className="disputes-description">
            View and manage your payslip disputes
          </p>
        </div>
        <button
          className="button-primary"
          onClick={() => setShowRaiseForm(true)}
        >
          Raise New Dispute
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* Disputes List */}
      <div className="disputes-container">
        {disputes.length === 0 ? (
          <div className="no-disputes">
            <div className="no-disputes-content">
              <div className="no-disputes-icon">📋</div>
              <h3>No Disputes Found</h3>
              <p>You haven't raised any payslip disputes yet.</p>
              <button
                className="button-primary"
                onClick={() => setShowRaiseForm(true)}
              >
                Raise Your First Dispute
              </button>
            </div>
          </div>
        ) : (
          <div className="disputes-grid">
            {disputes.map((dispute) => (
              <div key={dispute._id} className="dispute-card">
                <div className="dispute-card-header">
                  <div className="dispute-period">
                    Pay Period: {dispute.payPeriod}
                  </div>
                  {getStatusBadge(dispute.status)}
                </div>
                
                <div className="dispute-card-content">
                  <h4 className="dispute-reason">{dispute.reason}</h4>
                  {dispute.details && (
                    <p className="dispute-details">{dispute.details}</p>
                  )}
                </div>
                
                <div className="dispute-card-footer">
                  <span className="dispute-date">
                    Raised on {formatDate(dispute.createdAt)}
                  </span>
                  {dispute.updatedAt !== dispute.createdAt && (
                    <span className="dispute-updated">
                      Updated {formatDate(dispute.updatedAt)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Raise Dispute Form Modal */}
      {showRaiseForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <RaiseDisputeForm
              user={user}
              onClose={() => setShowRaiseForm(false)}
              onDisputeRaised={handleDisputeRaised}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dispute;