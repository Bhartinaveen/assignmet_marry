import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    name: string;
    mobile: string;
    email: string;
    password?: string;
    role: string;
    createdAt: Date;
}

const UserSchema: Schema = new Schema({
    name: { type: String, required: true },
    mobile: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'matchmaker' },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IUser>('User', UserSchema);
