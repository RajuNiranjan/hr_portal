import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  useAddEmployeeMutation,
  useUpdateEmployeeMutation,
} from "../redux/features/employe/employeApi";
import type { Employee } from "../redux/types/employe";
import { useEffect } from "react";
import toast from "react-hot-toast";

const employeeSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(50),
  username: z.string().min(3, "Username must be at least 3 characters").max(20),
  email: z.email("Enter a valid email address"),
  phone: z.string().optional(),
  website: z.string().optional(),
  skills: z
    .string()
    .nonempty("Enter at least one skill")
    .transform((val): string[] =>
      val
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    ),
  street: z.string().min(5, "Street must be at least 5 characters"),
  city: z.string().min(2, "City must be at least 2 characters"),
  zipcode: z.string().min(5).max(10),
  company: z.string().min(2, "Company name is required"),
  availableSlots: z
    .string()
    .refine((val) => /^\d{2}:\d{2}$/.test(val), "Must be in HH:MM format"),
  role: z.enum(["Admin", "Editor", "Viewer"]).default("Admin"),
  isActive: z.boolean().default(true),
});

type EmployeeFormData = z.output<typeof employeeSchema>;

const AddEmploye = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEditMode = Boolean(id);
  const existingEmployee = location.state?.employee as Employee | undefined;

  const [addEmployee, { isLoading: isAdding }] = useAddEmployeeMutation();
  const [updateEmployee, { isLoading: isUpdating }] =
    useUpdateEmployeeMutation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    mode: "onTouched",
  });
  // ✅ Pre-fill form if editing
  useEffect(() => {
    if (existingEmployee) {
      setValue("name", existingEmployee.name);
      setValue("username", existingEmployee.username);
      setValue("email", existingEmployee.email);
      setValue("phone", existingEmployee.phone || "");
      setValue("website", existingEmployee.website || "");
      setValue(
        "skills",
        existingEmployee.skills.join(", ") as unknown as string
      );
      setValue("street", existingEmployee.address.street);
      setValue("city", existingEmployee.address.city);
      setValue("zipcode", existingEmployee.address.zipcode);
      setValue("company", existingEmployee.company.name);
      setValue(
        "availableSlots",
        existingEmployee.availableSlots?.[0]?.slice(11, 16) || "09:00"
      );
      setValue("role", existingEmployee.role);
      setValue("isActive", existingEmployee.isActive);
    }
  }, [existingEmployee, setValue]);

  const convertToEmployeePayload = (
    form: EmployeeFormData
  ): Partial<Employee> => ({
    name: form.name,
    username: form.username,
    email: form.email,
    phone: form.phone,
    website: form.website,
    role: form.role,
    isActive: form.isActive,
    skills: form.skills,
    availableSlots: [form.availableSlots],
    address: {
      street: form.street,
      city: form.city,
      zipcode: form.zipcode,
    },
    company: {
      name: form.company,
    },
  });

  const onSubmit = async (data: EmployeeFormData) => {
    const payload = convertToEmployeePayload(data);
    try {
      if (isEditMode && existingEmployee) {
        await updateEmployee({
          id: existingEmployee._id!,
          ...payload,
        }).unwrap();

        toast.success("Employee updated successfully!");
      } else {
        await addEmployee(payload).unwrap();
        toast.success("Employee added successfully!");
      }

      navigate("/dashboard");
    } catch (err) {
      console.error("Error saving employee:", err);
      toast.error("Failed to save employee.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">
            {isEditMode ? "Edit Employee" : "Add New Employee"}
          </h1>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 font-medium"
          >
            Cancel
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white border rounded-lg shadow p-6 space-y-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <section>
              <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    {...register("name")}
                    placeholder="John Doe"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Username *
                  </label>
                  <input
                    type="text"
                    {...register("username")}
                    placeholder="johndoe"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.username && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.username.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="john@example.com"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    {...register("phone")}
                    placeholder="+1234567890"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Website
                  </label>
                  <input
                    type="text"
                    {...register("website")}
                    placeholder="https://example.com"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.website && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.website.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Role *
                  </label>
                  <select
                    {...register("role")}
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Editor">Editor</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold mb-4">Skills</h3>
              <input
                type="text"
                {...register("skills")}
                placeholder="React, TypeScript, Node.js"
                className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              />
              {errors.skills && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.skills.message}
                </p>
              )}
            </section>

            <section>
              <h3 className="text-lg font-semibold mb-4">Address</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Street *
                  </label>
                  <input
                    type="text"
                    {...register("street")}
                    placeholder="123 Main Street"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.street && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.street.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    {...register("city")}
                    placeholder="New York"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.city && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Zipcode *
                  </label>
                  <input
                    type="text"
                    {...register("zipcode")}
                    placeholder="10001"
                    className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.zipcode && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.zipcode.message}
                    </p>
                  )}
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <label className="block text-sm font-medium mb-1">
                Company Name *
              </label>
              <input
                type="text"
                {...register("company")}
                placeholder="Tech Corp"
                className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              />
              {errors.company && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.company.message}
                </p>
              )}
            </section>

            <section>
              <h3 className="text-lg font-semibold mb-4">Available Slot *</h3>
              <input
                type="text"
                {...register("availableSlots")}
                placeholder="09:00"
                className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              />
              {errors.availableSlots && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.availableSlots.message}
                </p>
              )}
            </section>

            <section>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register("isActive")}
                  className="w-4 h-4 border-gray-400 rounded"
                />
                <span className="text-sm font-medium">Active Employee</span>
              </label>
            </section>

            <div className="flex justify-end gap-3 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || isAdding || isUpdating}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium disabled:opacity-70"
              >
                {isSubmitting || isAdding || isUpdating
                  ? "Saving..."
                  : isEditMode
                  ? "Update Employee"
                  : "Create Employee"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddEmploye;
