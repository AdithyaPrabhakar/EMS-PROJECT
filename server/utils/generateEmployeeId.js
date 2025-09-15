const Employee = require("../models/Employee");

async function generateEmployeeId(department, position) {
  const deptCode = department.slice(0, 2).toUpperCase(); // e.g., "SA"
  const posCode = position.slice(0, 3).toUpperCase();     // e.g., "ACC"

  // Find the last employee with the same department + position
  const lastEmployee = await Employee.find({ department, position })
    .sort({ employeeId: -1 })
    .limit(1);

  let nextNumber = 1;

  if (lastEmployee.length > 0) {
    const lastId = lastEmployee[0].employeeId; // e.g., "SAACC003"
    const numberPart = lastId.slice(deptCode.length + posCode.length); // get numeric part
    nextNumber = parseInt(numberPart) + 1;
  }

  const paddedNumber = String(nextNumber).padStart(3, "0");

  return `${deptCode}${posCode}${paddedNumber}`; // e.g., "SAACC004"
}

module.exports = generateEmployeeId;

