const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const path = require("path");
const EmployeeModel = require("./models/Employee");
const upload = require("./upload"); // Using centralized multer config
const generateEmployeeId = require("./utils/generateEmployeeId");
const app = express();
const PayslipModel = require("./models/payslips");
// Middleware
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",  
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
}));
app.use(cookieParser());

// Serve uploaded images

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/EMPLOYEE")
    .then(() => console.log(" MongoDB connected successfully"))
    .catch(err => console.log(" MongoDB connection error:", err));

// Middleware to verify JWT
const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "No token found" });
    }
    jwt.verify(token, "JWT-SecretKey", (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: "Token is not valid" });
        }
        req.user = decoded;
        next();
    });
};

// Dashboard route — returns user details
app.get("/dashboard", verifyUser, async (req, res) => {
    try {
        const user = await EmployeeModel.findOne({ email: req.user.email }).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        console.log("User found:", user);
        return res.json(user);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal server error" });
    }
});


app.get("/payslips", verifyUser, async (req, res) => {
  try {
    const user = await EmployeeModel.findOne({ email: req.user.email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const payslips = await PayslipModel.find({ employeeId: user.employeeId });
    
    // No transformation needed - data already matches frontend structure
    res.json(payslips);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


app.post("/register", upload.single("profilePic"), async (req, res) => {
  try {
    const { name, email, password, department, position, joiningdate } = req.body;

    // Check if email already exists
    const existingUser = await EmployeeModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hash = await bcrypt.hash(password, 10);

    // Profile pic
    const profilePic = req.file
      ? `http://localhost:3001/uploads/${req.file.filename}`
      : "http://localhost:3001/uploads/default.png";

    // Generate employee ID
    const employeeId = await generateEmployeeId(department, position);

    // Save employee
    const newEmployee = await EmployeeModel.create({
      name,
      email,
      password: hash,
      profilePic,
      department,
      position,
      joiningdate,
      employeeId
    });

    return res.status(201).json({ message: "Registration successful", user: newEmployee });
  } catch (err) {
    console.error("Error during registration:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Login API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await EmployeeModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "No record exists" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Password incorrect" });
    }
    const token = jwt.sign(
      { email: user.email, employeeId: user.employeeId },
      "JWT-SecretKey",
      { expiresIn: "2h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.json({ message: "Success", user, token });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});



// Update Profile Picture API
app.put("/update-profile-pic", upload.single("profilePic"), verifyUser, async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image uploaded" });
        }

        const user = await EmployeeModel.findOne({ email: req.user.email });
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        // Save FULL URL
        const profilePic = `http://localhost:3001/uploads/${req.file.filename}`;
        user.profilePic = profilePic;
        await user.save();

        return res.status(200).json({
            message: "Profile picture updated successfully",
            profilePic
        });
    } catch (err) {
        console.error("Error updating profile picture:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});



// Logout API
app.get("/logout", (req, res) => {
    res.clearCookie("token");
    return res.json({ message: "Logged out successfully" });
});

// Start server
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});

// Get employee details by ID
app.get("/employee/:id", async (req, res) => {
    try {
        const employee = await EmployeeModel.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.json(employee);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});


app.post("/employee/:id/profile-pic", upload.single("profilePic"), async (req, res) => {
    try {
        const employee = await EmployeeModel.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }

        // Save new profile picture URL
        employee.profilePic = `http://localhost:3001/uploads/${req.file.filename}`;
        await employee.save();

        res.json({ message: "Profile picture updated successfully", employee });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});


// Add these endpoints to your existing index.js file

// Get dashboard stats - USING generatedAt FIELD
app.get("/dashboard/stats", verifyUser, async (req, res) => {
  try {
    const user = await EmployeeModel.findOne({ email: req.user.email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Get current date info
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const firstDayOfYear = new Date(currentYear, 0, 1); // January 1st of current year
    
    // Get all payslips generated in the current year
    const currentYearPayslips = await PayslipModel.find({
      employeeId: user.employeeId,
      generatedAt: {
        $gte: firstDayOfYear,
        $lte: currentDate
      }
    });

    // Calculate YTD earnings
    const ytdEarnings = currentYearPayslips.reduce((total, payslip) => {
      return total + (payslip.totals?.netSalary || 0);
    }, 0);

    // Get current month's payslip (alternative approach)
    const firstDayOfMonth = new Date(currentYear, currentDate.getMonth(), 1);
    const currentPayslip = await PayslipModel.findOne({
      employeeId: user.employeeId,
      generatedAt: {
        $gte: firstDayOfMonth,
        $lte: currentDate
      }
    }).sort({ generatedAt: -1 }); // Get the most recent payslip for this month

    // Get pending disputes count
    const pendingDisputes = 1; // Placeholder

    res.json({
      currentSalary: currentPayslip ? currentPayslip.totals.netSalary : 0,
      ytdEarnings,
      pendingDisputes
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get recent activities
app.get("/dashboard/activities", verifyUser, async (req, res) => {
  try {
    const user = await EmployeeModel.findOne({ email: req.user.email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Get recent payslips for activities
    const recentPayslips = await PayslipModel.find({ 
      employeeId: user.employeeId 
    })
    .sort({ generatedAt: -1 })
    .limit(5);

    // Transform payslips into activities
    const activities = recentPayslips.map(payslip => ({
      id: payslip._id,
      text: `${new Date(payslip.generatedAt).toLocaleString('default', { month: 'long', year: 'numeric' })} payslip generated`,
      time: getTimeAgo(payslip.generatedAt),
      icon: "payslip"
    }));

    // Add some sample dispute activities (you'll need to implement disputes)
    activities.push(
      {
        id: 1001,
        text: "Tax deduction dispute resolved",
        time: "1 week ago",
        icon: "resolved"
      },
      {
        id: 1002,
        text: "New dispute raised for overtime calculation",
        time: "2 weeks ago",
        icon: "dispute"
      }
    );

    res.json(activities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Helper function to calculate time ago
function getTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now - date;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  
  if (diffInDays === 0) return "Today";
  if (diffInDays === 1) return "1 day ago";
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  return `${Math.floor(diffInDays / 30)} months ago`;
}



// Add this to your main server file (app.js or server.js)
const Dispute = require("./models/Dispute"); // Adjust path as needed
const Payslip = require("./models/payslips"); // You'll need this model too
const router = express.Router();
// Add this to your index.js file - REPLACE the router section at the bottom


// Since you're using JWT tokens, not sessions, let's update the middleware
const verifyEmployee = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }
  jwt.verify(token, "JWT-SecretKey", (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: "Token is not valid" });
    }
    req.user = decoded;
    next();
  });
};

// API to create a new dispute
app.post("/api/disputes", verifyEmployee, async (req, res) => {
  try {
    const { employeeId, payslipId, payPeriod, reason, details } = req.body;

    // Validate required fields
    if (!employeeId || !payslipId || !payPeriod || !reason) {
      return res.status(400).json({ 
        error: "All required fields must be provided." 
      });
    }

    // Verify the employee can only create disputes for their own payslips
    if (req.user.employeeId !== employeeId) {
      return res.status(403).json({ 
        error: "You can only raise disputes for your own payslips." 
      });
    }

    // Verify the payslip exists and belongs to the employee
    const payslip = await PayslipModel.findOne({ 
      _id: payslipId, 
      employeeId: employeeId 
    });

    if (!payslip) {
      return res.status(404).json({ 
        error: "Payslip not found or doesn't belong to you." 
      });
    }

    // Check if a dispute already exists for this payslip
    const existingDispute = await Dispute.findOne({ 
      employeeId, 
      payslipId 
    });

    if (existingDispute) {
      return res.status(400).json({ 
        error: "A dispute already exists for this payslip." 
      });
    }

    // Create new dispute
    const dispute = new Dispute({
      employeeId,
      payslipId,
      payPeriod,
      reason: reason.trim(),
      details: details ? details.trim() : undefined,
    });

    await dispute.save();

    res.status(201).json({ 
      message: "Dispute raised successfully", 
      dispute 
    });

  } catch (error) {
    console.error("Error creating dispute:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// API to get disputes of a specific employee
app.get("/api/disputes/:employeeId", verifyEmployee, async (req, res) => {
  try {
    const { employeeId } = req.params;

    // Verify the employee can only view their own disputes
    if (req.user.employeeId !== employeeId) {
      return res.status(403).json({ 
        error: "You can only view your own disputes." 
      });
    }

    const disputes = await Dispute.find({ employeeId })
      .sort({ createdAt: -1 }); // Sort by newest first

    console.log(`Found ${disputes.length} disputes for employee ${employeeId}`);
    res.json(disputes);

  } catch (error) {
    console.error("Error fetching disputes:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// API to get payslips for an employee (needed for the dispute form)
// Update your payslips API with debugging
app.get("/payslips/:employeeId", verifyEmployee, async (req, res) => {
  try {
    const { employeeId } = req.params;

    if (req.user.employeeId !== employeeId) {
      return res.status(403).json({ 
        error: "You can only view your own payslips." 
      });
    }

    const payslips = await PayslipModel.find({ employeeId })
      .sort({ createdAt: -1 });

    // Debug: Log the raw payslip data
    console.log("Raw payslip data:", JSON.stringify(payslips[0], null, 2));

    // Transform the data
    const transformedPayslips = payslips.map(payslip => {
      console.log("Transforming payslip:", payslip._id);
      console.log("Totals object:", payslip.totals);
      
      return {
        _id: payslip._id,
        employeeId: payslip.employeeId,
        payPeriod: payslip.payPeriod,
        basicSalary: payslip.totals?.basicSalary || 0,
        allowances: payslip.totals?.allowances || 0,
        deductions: payslip.totals?.deductions || 0,
        netSalary: payslip.totals?.netSalary || 0,
        createdAt: payslip.createdAt,
        generatedAt: payslip.generatedAt
      };
    });

    console.log("Transformed payslip:", JSON.stringify(transformedPayslips[0], null, 2));
    res.json(transformedPayslips);

  } catch (error) {
    console.error("Error fetching payslips:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// API to get a specific dispute by ID
app.get("/api/disputes/:employeeId/:disputeId", verifyEmployee, async (req, res) => {
  try {
    const { employeeId, disputeId } = req.params;

    // Verify the employee can only view their own disputes
    if (req.user.employeeId !== employeeId) {
      return res.status(403).json({ 
        error: "You can only view your own disputes." 
      });
    }

    const dispute = await Dispute.findOne({ 
      _id: disputeId, 
      employeeId 
    });

    if (!dispute) {
      return res.status(404).json({ 
        error: "Dispute not found." 
      });
    }

    res.json(dispute);

  } catch (error) {
    console.error("Error fetching dispute:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// API to update dispute status (for admin use)
app.put("/api/disputes/:disputeId/status", async (req, res) => {
  try {
    const { disputeId } = req.params;
    const { status, adminNotes } = req.body;

    // Validate status
    const validStatuses = ["Pending", "In Review", "Resolved", "Rejected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: "Invalid status. Must be one of: " + validStatuses.join(", ") 
      });
    }

    const dispute = await Dispute.findByIdAndUpdate(
      disputeId,
      { 
        status,
        adminNotes: adminNotes || undefined,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!dispute) {
      return res.status(404).json({ 
        error: "Dispute not found." 
      });
    }

    res.json({ 
      message: "Dispute status updated successfully", 
      dispute 
    });

  } catch (error) {
    console.error("Error updating dispute status:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});