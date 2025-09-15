import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";
function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [department, setDepartment] = useState("IT");
    const [position, setPosition] = useState("");
    const [joiningdate, setJoiningdate] = useState("");

  // Define positions for each department
  const positionsByDepartment = {
    IT: ["Developer", "Tester", "DevOps", "System Admin"],
    HR: ["Recruiter", "HR Manager", "Payroll Specialist"],
    Finance: ["Accountant", "Financial Analyst", "Auditor"],
    Sales: ["Sales Executive", "Account Manager", "Sales Manager"],
    Marketing: ["SEO Specialist", "Content Writer", "Marketing Manager"]
  };
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !password|| !department || !position||!joiningdate) {
            alert("Please fill all the fields");
            return;
        }

        try {
            const result = await axios.post("http://localhost:3001/register", { name, email, password, department, position,joiningdate });

            if (result.status === 201) {
                alert("Signup successful! Please login.");
                navigate("/login");
            } else {
                alert(result.data.message || "Registration failed");
            }
        } catch (err) {
            console.error(err);
            alert("Something went wrong. Please try again!");
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center bg-secondary vh-100">
            <div className="bg-white p-3 rounded w-25">
                <h2>Add Employee</h2>
                <form onSubmit={handleSubmit}>
                    {/* Username */}
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input type="text" className="form-control" id="username" onChange={(e) => setName(e.target.value)} />
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input type="email" className="form-control" id="email" onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    {/* Department */}
                      <div>
                    <div className="mb-3">
                      <label htmlFor="department" className="form-label">Department</label>
                      <select
                        className="form-select"
                        id="department"
                        value={department}
                        onChange={(e) => {
                          setDepartment(e.target.value);
                          setPosition(""); // reset position when department changes
                        }}
                      >
                        {Object.keys(positionsByDepartment).map((dept) => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </div>
                    {/* Position */}
                        <div className="mb-3">
                          <label htmlFor="position" className="form-label">Position</label>
                          <select
                            className="form-select"
                            id="position"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                          >
                            <option value="">Select Position</option>
                            {positionsByDepartment[department].map((pos) => (
                              <option key={pos} value={pos}>{pos}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      
                    {/*joining date */}
                    <div className="mb-3">
                          <label htmlFor="joiningdate" className="form-label">Joining date</label>
                          <input
                            type="date"
                            className="form-control"
                            id="joiningdate"
                            value={joiningdate}
                            onChange={(e) => setJoiningdate(e.target.value)}
                          />
                  </div>
                              
                 

                    {/* Submit */}
                    <button type="submit" className="btn btn-black w-100">Add</button>
                </form>

                <p className="mt-2">Already have an account?</p>
                <Link to="/login" className="btn btn-light border w-100 rounded-0 text-decoration-none">
                    Login
                </Link>
            </div>
        </div>
    );
}

export default Signup;
