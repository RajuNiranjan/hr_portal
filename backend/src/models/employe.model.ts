import { Schema, model } from 'mongoose';

export interface EmployeType {
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  isActive: boolean;
  skills: string[];
  avaliblavailableSlots: string[];
  address: {
    street: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
  };
}

const EmployeSchema = new Schema<EmployeType>(
  {
    name: { type: String, required: true },
    username: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    website: { type: String },
    role: { type: String, enum: ['Admin', 'Editor', 'Viewer'], default: 'Admin' },
    isActive: { type: Boolean, default: true },
    skills: [{ type: String }],
    avaliblavailableSlots: [{ type: String }],
    address: {
      street: { type: String },
      city: { type: String },
      zipcode: { type: String },
    },
    company: {
      name: { type: String },
    },
  },
  { timestamps: true }
);

export const EmployeModel = model<EmployeType>('Employe', EmployeSchema);
