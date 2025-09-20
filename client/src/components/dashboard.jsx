import React, { useState, useEffect } from "react";
import axios from "axios";
import "./EmployeeDashboard.css";
import EmployeeDashboard from "./stats";
import OverviewTab from "./overviewtab";
import Dispute from "./dispute";
import RaiseDisputeForm from "./RaiseDisputeForm";
// Helper Functions

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

const getStatusBadge = (status) => {
  let badgeClass = "";
  let badgeText = "";

  switch (status) {
    case "paid":
    case "resolved":
      badgeClass = "badge-resolved";
      badgeText = "Resolved";
      break;
    case "pending":
    case "in-progress":
      badgeClass = "badge-in-progress";
      badgeText = "In Progress";
      break;
    default:
      return null;
  }
  return <div className={`badge ${badgeClass}`}>{badgeText}</div>;
};

function Dashboard() {
  const [activeTab, setActiveTab] = useState("EmployeeDashboard");
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profilePicUploading, setProfilePicUploading] = useState(false);
  axios.defaults.withCredentials = true;

  // Fetch logged-in employee data
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get("http://localhost:3001/dashboard");
        setEmployee(res.data);
      } catch (err) {
        console.error("Error fetching employee data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, []);



  // Handle profile picture change
  const handleProfilePicChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      setProfilePicUploading(true);
      const res = await axios.put("http://localhost:3001/update-profile-pic", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      // Update UI instantly with new profile pic
      setEmployee((prev) => ({ ...prev, profilePic: res.data.profilePic }));
      alert("Profile picture updated successfully!");
    } catch (err) {
      console.error("Error updating profile picture:", err);
      alert("Failed to update profile picture.");
    } finally {
      setProfilePicUploading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading your dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-left">
            <div className="avatar-large">
              <img
                src={employee?.profilePic || "https://ui-avatars.com/api/?name=User"}
                alt={employee?.name || "Employee"}
                className="avatar-img"
              />
            </div>
            <div>
              <h1 className="employee-name">{employee?.name}</h1>
              <p className="employee-info">
                {employee?.position} - {employee?.department}
              </p>
            </div>
          </div>
          <div className="header-right">
            <p className="employee-info-label">Employee ID</p>
            <p className="employee-id">{employee?.employeeId}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="dashboard-tabs">
          <div className="tabs-list">
              <button
                 className={`tab-trigger ${activeTab === "EmployeeDashboard" ? "active" : ""}`} 
                 onClick={() => setActiveTab("EmployeeDashboard")}>
                Overview
              </button>



            <button
              className={`tab-trigger ${activeTab === "overview" ? "active" : ""}`}
                onClick={() => setActiveTab("overview")}>
              Payslips
            </button>
            <button
              className={`tab-trigger ${activeTab === "disputes" ? "active" : ""}`}
              onClick={() => setActiveTab("disputes")}
            >
              Disputes
            </button>
            <button
              className={`tab-trigger ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              Profile
            </button>
          </div>

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="tab-content">
              <div className="card card-profile">
                <div className="card-header-full">
                  <h3 className="card-title-lg">Employee Profile</h3>
                  <p className="card-description-lg">
                    Your personal and employment information
                  </p>
                </div>
                <div className="profile-card-content">
                  <div className="profile-header">
                    <div className="avatar-xl">
                           <img
                            src={employee?.profilePic || "https://ui-avatars.com/api/?name=User"}
                            alt={employee?.name || "Employee"}
                            className="avatar-img"
                            />

                    </div>

                    <label className="button-secondary">
                      {profilePicUploading ? "Uploading..." : "Change Photo"}
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleProfilePicChange}
                      />
                    </label>
                  </div>
                  <div className="separator" />

                  {/* Employee Info */}
                  <div className="profile-info-grid">
                    <div className="info-section">
                      <h4 className="info-section-title">Personal Information</h4>
                      <div className="info-group">
                        <div>
                          <label className="info-label">Full Name</label>
                          <p className="info-value">{employee?.name}</p>
                        </div>
                        <div>
                          <label className="info-label">Email Address</label>
                          <p className="info-value">{employee?.email}</p>
                        </div>
                        <div>
                          <label className="info-label">Employee ID</label>
                          <p className="info-value">{employee?.employeeId}</p>
                        </div>
                      </div>
                    </div>

                    <div className="info-section">
                      <h4 className="info-section-title">Employment Details</h4>
                      <div className="info-group">
                        <div>
                          <label className="info-label">Department</label>
                          <p className="info-value">{employee?.department}</p>
                        </div>
                        <div>
                          <label className="info-label">Position</label>
                          <p className="info-value">{employee?.position}</p>
                        </div>
                        <div>
                          <label className="info-label">Joining Date</label>
                          <p className="info-value">
                            {new Date(employee?.joiningdate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="separator" />
                  <div className="profile-buttons">
                    {/* <button className="button-primary">Update Profile</button>
                    <button className="button-secondary">Change Password</button> */}
                  </div>
                </div>
              </div>
            </div>
          )}

       
{activeTab === "EmployeeDashboard" && (
   <EmployeeDashboard user={employee} />
)}

{activeTab === "overview" && (
   <OverviewTab user={employee} />
)}

{activeTab === "disputes" && <Dispute user={employee} />}


        </div>
      </div>
    </div>
  );
}

export default Dashboard;
