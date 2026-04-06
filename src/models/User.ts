import mongoose from 'mongoose';
import { UserRole } from '../auth/rbac';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: Object.values(UserRole),
    default: UserRole.ANALYST,
  },
  budget: { type: mongoose.Schema.Types.ObjectId, ref: 'Budget' },
  transactions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Transaction' }],
}, { timestamps: true });

export const User = mongoose.model('User', UserSchema);