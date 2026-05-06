const Employee = require("../models/Employee");

// CREATE
exports.createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, jobTitle, department, status } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({ ok: false, message: "Missing required fields" });
    }

    const existing = await Employee.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ ok: false, message: "Employee email already exists" });
    }

    const employee = await Employee.create({
      firstName,
      lastName,
      email,
      jobTitle: jobTitle || null,
      department: department || null,
      status: status || "active",
    });

    return res.status(201).json({ ok: true, employee });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

// READ ALL
exports.listEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll({ order: [["createdAt", "DESC"]] });
    return res.json({ ok: true, employees });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

// READ ONE
exports.getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) {
      return res.status(404).json({ ok: false, message: "Employee not found" });
    }
    return res.json({ ok: true, employee });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

// UPDATE
exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) {
      return res.status(404).json({ ok: false, message: "Employee not found" });
    }

    const allowed = ["firstName", "lastName", "email", "jobTitle", "department", "status"];
    for (const key of allowed) {
      if (req.body[key] !== undefined) employee[key] = req.body[key];
    }

    await employee.save();
    return res.json({ ok: true, employee });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};

// DELETE
exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) {
      return res.status(404).json({ ok: false, message: "Employee not found" });
    }

    await employee.destroy();
    return res.json({ ok: true, message: "Employee deleted" });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message });
  }
};