const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    employeeId: { type: String },
    department: { type: String },
    position: { type: String },
    joiningdate: { type: Date },
    profilePic: {
        type: String,
        default: "/uploads/default.png"
    }
}, { timestamps: true });

const EmployeeModel = mongoose.model("employees", employeeSchema);
module.exports = EmployeeModel;
