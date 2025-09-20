import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./overviewtab.css";
import { FaDownload } from "react-icons/fa";
type Payslip = {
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
};

type OverviewTabProps = {
  user: {
    _id: string;
    employeeId: string;
    name: string;
    department: string;
    position: string;
    [key: string]: any;
  } | null;
};

const OverviewTab: React.FC<OverviewTabProps> = ({ user }) => {
  const [payslips, setPayslips] = useState<Payslip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [generatingPdf, setGeneratingPdf] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchPayslips = async () => {
      try {
        console.log("User in OverviewTab:", user);
        
        if (!user) {
          setError("User not loaded yet");
          setLoading(false);
          return;
        }

        const res = await axios.get("http://localhost:3001/payslips", {
          withCredentials: true
        });
        
        console.log("API Response data:", res.data);
        console.log("First payslip structure:", res.data[0]);
        
        setPayslips(res.data);
      } catch (err: any) {
        console.error("Full error details:", err.response?.data || err.message);
        if (err.response?.status === 401) {
          setError("Please login again");
        } else {
          setError("Failed to load payslips");
        }
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchPayslips();
    } else {
      setLoading(false);
      setError("User not available");
    }
  }, [user]);

  const generatePDF = async (payslip: Payslip) => {
    if (!user) return;
    
    setGeneratingPdf(payslip._id);
    
    try {
      // Create a temporary div to hold the PDF content
      const pdfContainer = document.createElement('div');
      pdfContainer.style.position = 'absolute';
      pdfContainer.style.left = '-9999px';
      pdfContainer.style.width = '800px';
      pdfContainer.style.padding = '20px';
      pdfContainer.style.backgroundColor = 'white';
      pdfContainer.style.fontFamily = 'Arial, sans-serif';
      
      // Build the PDF content
      pdfContainer.innerHTML = `
        <div id="payslip-template">
          <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #333; padding-bottom: 10px;">
            <h1 style="color: #4361ee; margin: 0;">COMPANY NAME</h1>
            <h2 style="margin: 5px 0; color: #333;">Salary Payslip</h2>
            <p style="margin: 0; color: #666;">Pay Period: ${payslip.payPeriod}</p>
          </div>
          
          <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
            <div>
              <h3 style="margin: 0 0 10px 0; color: #333;">Employee Details</h3>
              <p style="margin: 5px 0;"><strong>Name:</strong> ${user.name}</p>
              <p style="margin: 5px 0;"><strong>Employee ID:</strong> ${user.employeeId}</p>
              <p style="margin: 5px 0;"><strong>Department:</strong> ${user.department}</p>
              <p style="margin: 5px 0;"><strong>Position:</strong> ${user.position}</p>
            </div>
            
            <div>
              <h3 style="margin: 0 0 10px 0; color: #333;">Payslip Details</h3>
              <p style="margin: 5px 0;"><strong>Pay Date:</strong> ${new Date().toLocaleDateString()}</p>
              <p style="margin: 5px 0;"><strong>Status:</strong> ${payslip.status}</p>
            </div>
          </div>
          
          <div style="margin-bottom: 20px;">
            <h3 style="margin: 0 0 10px 0; color: #333;">Earnings</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">Basic Salary</td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${payslip.components.basic.toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">House Rent Allowance (HRA)</td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${payslip.components.hra.toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">Other Allowances</td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${payslip.components.allowances.toLocaleString()}</td>
              </tr>
              <tr style="font-weight: bold;">
                <td style="padding: 8px; border-bottom: 2px solid #333;">Gross Earnings</td>
                <td style="padding: 8px; border-bottom: 2px solid #333; text-align: right;">₹${payslip.totals.grossSalary.toLocaleString()}</td>
              </tr>
            </table>
          </div>
          
          <div style="margin-bottom: 20px;">
            <h3 style="margin: 0 0 10px 0; color: #333;">Deductions</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #ddd;">Taxes and Deductions</td>
                <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">-₹${payslip.components.deductions.toLocaleString()}</td>
              </tr>
              <tr style="font-weight: bold;">
                <td style="padding: 8px; border-bottom: 2px solid #333;">Total Deductions</td>
                <td style="padding: 8px; border-bottom: 2px solid #333; text-align: right;">-₹${payslip.components.deductions.toLocaleString()}</td>
              </tr>
            </table>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px;">
            <h3 style="margin: 0 0 10px 0; color: #333; text-align: center;">Net Salary</h3>
            <p style="text-align: center; font-size: 24px; font-weight: bold; color: #4361ee; margin: 0;">
              ₹${payslip.totals.netSalary.toLocaleString()}
            </p>
          </div>
          
          <div style="margin-top: 30px; text-align: center; color: #666; font-size: 12px;">
            <p>This is a computer-generated payslip and does not require a signature.</p>
            <p>Generated on: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `;
      
      document.body.appendChild(pdfContainer);
      
      // Convert to canvas then to PDF
      const canvas = await html2canvas(pdfContainer, {
        scale: 2, // Higher quality
        useCORS: true,
        logging: false
      });
      
      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      
      // Generate filename
      const fileName = `Payslip_${user.employeeId}_${payslip.payPeriod.replace('/', '-')}.pdf`;
      
      // Download the PDF
      pdf.save(fileName);
      
      // Clean up
      document.body.removeChild(pdfContainer);
      
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setGeneratingPdf(null);
    }
  };

  if (loading) return <p>Loading payslips...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="overviewTab">
      <h3 className="payslips-title">Payslips</h3>
      
      {payslips.length === 0 ? (
        <div className="no-payslips">
          <div className="no-data-icon">📄</div>
          <p>No payslips available yet.</p>
          <p className="subtext">Your payslips will appear here once they're generated.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="payslips-table">
            <thead>
              <tr>
                <th className="table-header">Pay Period</th>
                <th className="table-header">Basic</th>
                <th className="table-header">HRA</th>
                <th className="table-header">Allowances</th>
                <th className="table-header">Deductions</th>
                <th className="table-header">Gross Salary</th>
                <th className="table-header">Net Salary</th>
                <th className="table-header">Status</th>
                <th className="table-header">Action</th>
              </tr>
            </thead>
            <tbody>
              {payslips.map((payslip) => (
                <tr key={payslip._id} className="table-row">
                  <td className="table-cell period-cell">
                    <span className="period-text">{payslip.payPeriod}</span>
                  </td>
                  <td className="table-cell amount-cell">
                    ₹{payslip.components.basic.toLocaleString()}
                  </td>
                  <td className="table-cell amount-cell">
                    ₹{payslip.components.hra.toLocaleString()}
                  </td>
                  <td className="table-cell amount-cell">
                    ₹{payslip.components.allowances.toLocaleString()}
                  </td>
                  <td className="table-cell deductions-cell">
                    -₹{payslip.components.deductions.toLocaleString()}
                  </td>
                  <td className="table-cell gross-cell">
                    <strong>₹{payslip.totals.grossSalary.toLocaleString()}</strong>
                  </td>
                  <td className="table-cell net-cell">
                    <strong className="net-amount">
                      ₹{payslip.totals.netSalary.toLocaleString()}
                    </strong>
                  </td>
                  <td className="table-cell status-cell">
                    <span className={`status-badge ${payslip.status.toLowerCase()}`}>
                      {payslip.status}
                    </span>
                  </td>
                  <td className="table-cell action-cell">
                    <div 
  onClick={() => generatePDF(payslip)}
  className={`download-icon ${generatingPdf === payslip._id ? 'disabled' : ''}`}
  style={{ cursor: generatingPdf === payslip._id ? 'not-allowed' : 'pointer' }}
>
  {generatingPdf === payslip._id ? 'Generating...' : <FaDownload size={20} />}
</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OverviewTab;