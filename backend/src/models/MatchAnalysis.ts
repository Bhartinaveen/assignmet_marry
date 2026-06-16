import mongoose, { Schema, Document } from 'mongoose';

export interface IMatchAnalysis extends Document {
    pairId: string; // A sorted concatenation of the two customer IDs to ensure uniqueness regardless of order
    matchPercentage: number;
    explanation: string;
    intro: string;
    strengths: string[];
    risks: string[];
    createdAt: Date;
}

const MatchAnalysisSchema: Schema = new Schema({
    pairId: { type: String, required: true, unique: true },
    matchPercentage: { type: Number, required: true },
    explanation: { type: String, required: true },
    intro: { type: String, required: true },
    strengths: { type: [String], default: [] },
    risks: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IMatchAnalysis>('MatchAnalysis', MatchAnalysisSchema);
