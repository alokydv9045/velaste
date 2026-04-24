import mongoose from 'mongoose';

export type User = {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  avatar?: string;
  savedAddresses?: Array<{
    _id: string;
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country?: string;
    phone?: string;
  }>;
  savedCoupons?: string[];
};

const SavedAddressSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String },
    phone: { type: String },
  },
  { _id: true, timestamps: true },
);

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    isAdmin: { type: Boolean, required: true, default: false },
    avatar: { type: String },
    savedAddresses: { type: [SavedAddressSchema], default: [] },
    savedCoupons: { type: [String], default: [] },
  },
  { timestamps: true },
);

const UserModel = mongoose.models?.User || mongoose.model('User', UserSchema);

// Helpful compound index for loyalty queries
try {
  UserSchema.index({ loyaltyTier: 1, loyaltyPoints: -1 });
} catch { }

export default UserModel;
