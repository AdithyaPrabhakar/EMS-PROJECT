import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './stats.css';

// Define TypeScript interfaces
interface Payslip {
  _id: string;
  payPeriod: string;
  components: {
    basic: number;
    hra: number;
    allowances: number;
    deductions: number;
  };
  totals: {
    grossSalary: number;
    netSalary: number;
  };
  status: string;
  generatedAt: string;
}

interface Employee {
  _id: string;
  name: string;
  email: string;
  employeeId: string;
  department: string;
  position: string;
  joiningdate: string;
  profilePic: string;
}

interface ActivityItem {
  id: number;
  text: string;
  time: string;
  icon: string;
}

interface DashboardStats {
  currentSalary: number;
  ytdEarnings: number;
  pendingDisputes: number;
}

const EmployeeDashboard: React.FC = () => {
  const [payslips, setPayslips] = useState<Payslip[]>([]);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set axios defaults
    axios.defaults.withCredentials = true;

    const fetchData = async () => {
      try {
        // Fetch employee data
        const employeeResponse = await axios.get("http://localhost:3001/dashboard");
        setEmployee(employeeResponse.data);

        // Fetch payslips
        const payslipsResponse = await axios.get("http://localhost:3001/payslips");
        setPayslips(payslipsResponse.data);

        // Fetch dashboard stats
        const statsResponse = await axios.get("http://localhost:3001/dashboard/stats");
        setStats(statsResponse.data);

        // Fetch activities
        const activitiesResponse = await axios.get("http://localhost:3001/dashboard/activities");
        setActivities(activitiesResponse.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading your dashboard...</div>;
  }

  return (
    <div className="dashboard">
      
      
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-title">Current Salary</div>
            <div className="stat-icon salary-icon">
              <i className="fas fa-dollar-sign"></i>
            </div>
          </div>
          <div className="stat-amount">Rs. {stats?.currentSalary?.toLocaleString() || '0'}</div>
          <div className="stat-description">Net pay for current month</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-title">YTD Earnings</div>
            <div className="stat-icon ytd-icon">
              <i className="fas fa-check-circle"></i>
            </div>
          </div>
          <div className="stat-amount">Rs. {stats?.ytdEarnings?.toLocaleString() || '0'}</div>
          <div className="stat-description">Year to Date earnings</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-title">Pending Disputes</div>
            <div className="stat-icon dispute-icon">
              <i className="fas fa-exclamation-circle"></i>
            </div>
          </div>
          <div className="stat-amount">{stats?.pendingDisputes || '0'}</div>
          <div className="stat-description">Requires attention</div>
        </div>
      </div>
      
      <div className="content-section">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Payslips</div>
            <a href="#" className="view-all">View all</a>
          </div>
          <div className="card-content">
            {payslips.slice(0, 3).map((payslip) => (
              <div key={payslip._id} className="payslip-item">
                <div className="payslip-info">
                  <div className="payslip-period">
                    {new Date(payslip.generatedAt).toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </div>
                  <div className="payslip-amount">Net Rs. {payslip.totals.netSalary.toLocaleString()}</div>
                </div>
                <div className={`payslip-status status-${payslip.status.toLowerCase()}`}>
                  {payslip.status}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Activity</div>
            <a href="#" className="view-all">View all</a>
          </div>
          <div className="card-content">
            {activities.slice(0, 3).map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon icon-${activity.icon}`}>
                  <i className={
                    activity.icon === 'payslip' ? 'fas fa-file-invoice-dollar' :
                    activity.icon === 'resolved' ? 'fas fa-check-circle' :
                    'fas fa-exclamation-circle'
                  }></i>
                </div>
                <div className="activity-content">
                  <div className="activity-text">{activity.text}</div>
                  <div className="activity-time">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;