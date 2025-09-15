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
const PayslipModel = require("./models/payslip");
// Middleware
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",  
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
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
        return res.json(user);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal server error" });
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

        const token = jwt.sign({ email: user.email }, "JWT-SecretKey", { expiresIn: "2h" });
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        return res.json({ message: "Success", user });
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







