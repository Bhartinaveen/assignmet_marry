import mongoose, { Document, Schema } from 'mongoose';

export interface ICustomer extends Document {
  firstName: string;
  lastName: string;
  gender: 'Male' | 'Female';
  dateOfBirth: Date;
  age: number;
  height: number; // in cm
  country: string;
  city: string;
  
  // Education
  undergradCollege: string;
  degree: string;

  // Professional
  income: number;
  currentCompany: string;
  designation: string;

  // Family
  siblings: number;
  languagesKnown: string[];

  // Preferences
  caste: string;
  religion: string;
  wantKids: 'Yes' | 'No' | 'Maybe';
  openToRelocate: 'Yes' | 'No' | 'Maybe';
  openToPets: 'Yes' | 'No' | 'Maybe';

  // Status
  maritalStatus: 'Never Married' | 'Divorced' | 'Widowed' | 'Awaiting Divorce';
}

const CustomerSchema: Schema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female'], required: true },
  dateOfBirth: { type: Date, required: true },
  age: { type: Number, required: true },
  height: { type: Number, required: true },
  country: { type: String, required: true },
  city: { type: String, required: true },
  
  undergradCollege: { type: String, required: true },
  degree: { type: String, required: true },
  
  income: { type: Number, required: true },
  currentCompany: { type: String, required: true },
  designation: { type: String, required: true },
  
  siblings: { type: Number, required: true },
  languagesKnown: [{ type: String }],
  
  caste: { type: String, required: true },
  religion: { type: String, required: true },
  wantKids: { type: String, enum: ['Yes', 'No', 'Maybe'], required: true },
  openToRelocate: { type: String, enum: ['Yes', 'No', 'Maybe'], required: true },
  openToPets: { type: String, enum: ['Yes', 'No', 'Maybe'], required: true },

  maritalStatus: { type: String, enum: ['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce'], default: 'Never Married' }
}, {
  timestamps: true
});

export default mongoose.model<ICustomer>('Customer', CustomerSchema);
