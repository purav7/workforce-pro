require("dotenv").config();
const bcrypt = require("bcrypt");
const sequelize = require("./config/database");

const User = require("./models/User");
const Employee = require("./models/Employee");
const TimeOffRequest = require("./models/TimeOffRequest");

async function seed() {
  try {
    await sequelize.authenticate();

    // Admin
    const [admin] = await User.findOrCreate({
      where: { email: "admin@test.com" },
      defaults: {
        name: "Admin",
        role: "admin",
        password: await bcrypt.hash("admin1234", 10),
      },
    });

    // Employee user
    const [employeeUser] = await User.findOrCreate({
      where: { email: "employee@test.com" },
      defaults: {
        name: "Employee",
        role: "employee",
        password: await bcrypt.hash("pass1234", 10),
      },
    });

    // Employee record
    await Employee.findOrCreate({
      where: { email: "jane.doe@company.com" },
      defaults: {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@company.com",
        jobTitle: "Cashier",
        department: "Retail",
      },
    });

    // Time off request
    await TimeOffRequest.findOrCreate({
      where: {
        userId: employeeUser.id,
        startDate: "2026-02-10",
        endDate: "2026-02-12",
      },
      defaults: {
        reason: "Seeded vacation",
        status: "approved",
        managerNote: "Seed approval",
      },
    });

    console.log("✅ Seed completed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  }
}

seed();