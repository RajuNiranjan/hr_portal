import { EmployeModel } from "../models/employe.model";
import { Request, Response } from "express";

export const getEmployes = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 5;
    const skip = (page - 1) * limit;

    const search = (req.query.search as string) || "";
    const role = req.query.role as string | undefined;
    const status = req.query.status as string | undefined;

    const query: any = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    if (role) query.role = role;
    if (status) query.isActive = status === "active";

    const [employees, total] = await Promise.all([
      EmployeModel.find(query).skip(skip).limit(limit),
      EmployeModel.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limit);

    return res.json({
      employees,
      total,
      page,
      totalPages,
    });
  } catch (err) {
    console.error("Error fetching employees:", err);
    res.status(500).json({ message: "Failed to fetch employees" });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  const emp = await EmployeModel.create(req.body);
  res.status(201).json(emp);
};

export const updateEmployee = async (req: Request, res: Response) => {
  console.log(req.body);
  const updated = await EmployeModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

export const deleteEmployee = async (req: Request, res: Response) => {
  console.log(req.params, req);
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Employee ID is required" });
    }

    const deletedEmployee = await EmployeModel.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    return res.json({ message: "Deleted successfully" });
  } catch (error) {
    console.error("Error deleting employee:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
