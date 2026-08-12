import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import Employee from "./models/Employee.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "TNS Workforce API" });
});

app.get("/api/employees", async (_req, res) => {
  try {
    const employees = await Employee.find({}).sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    res.status(400).json({ error: "Invalid employee id" });
  }
});

app.post("/api/employees", async (req, res) => {
  try {
    const { name, email, role, department } = req.body;

    if (!name?.trim() || !email?.trim() || !role?.trim() || !department?.trim()) {
      return res.status(400).json({ error: "All employee fields are required." });
    }

    const employee = await Employee.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: role.trim(),
      department: department.trim(),
    });

    res.status(201).json(employee);
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ error: "An employee with this email already exists." });
    }
    res.status(400).json({ error: error.message });
  }
});

app.put("/api/employees/:id", async (req, res) => {
  try {
    const { name, email, role, department } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      {
        name: name?.trim(),
        email: email?.trim().toLowerCase(),
        role: role?.trim(),
        department: department?.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ error: "An employee with this email already exists." });
    }
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully", employee });
  } catch (error) {
    res.status(400).json({ error: "Invalid employee id" });
  }
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`TNS Workforce API running on http://localhost:${PORT}`);
  });
});
