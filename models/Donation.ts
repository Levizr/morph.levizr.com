import mongoose, { Schema, model, models } from "mongoose";
import type { ChargeCurrency } from "@/lib/sponsor";

export type DonationStatus = "created" | "paid" | "failed";

export interface IDonation extends mongoose.Document {
  name: string;
  email: string;
  address: string;
  contact: string;
  /** Sticker price in USD — exactly what the donor entered. */
  amountUSD: number;
  /**
   * ALWAYS INR paise, for single-currency bookkeeping.
   * - INR charge: exact paise Razorpay charged (e.g. 239800 = ₹2,398).
   * - USD charge: INR-paise equivalent at the charge-time fxRate
   *   (e.g. $5 @ 95.93 → 48000). Razorpay settles USD to INR at its own
   *   rate, so for USD this is the bookkeeping equivalent, not the charged
   *   cents — the exact charge is amountUSD × 100 cents by definition.
   */
  paise: number;
  chargeCurrency: ChargeCurrency;
  /**
   * USD→INR rate applied (live rate, or the hardcoded fallback). Always
   * stored: with amountUSD + fxRate + paise you can reconstruct exactly
   * what the donor entered and what paise value was booked.
   */
  fxRate?: number;
  receipt: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: DonationStatus;
  timezone?: string;
  createdAt: Date;
  updatedAt: Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    name: { type: String, default: "", maxlength: 80 },
    email: { type: String, default: "", maxlength: 120 },
    address: { type: String, default: "", maxlength: 300 },
    contact: { type: String, default: "", maxlength: 30 },
    amountUSD: { type: Number, required: true, min: 1, max: 10000 },
    paise: { type: Number, required: true, min: 1 },
    chargeCurrency: { type: String, enum: ["USD", "INR"], required: true },
    fxRate: { type: Number, min: 1 },
    receipt: { type: String, required: true },
    razorpayOrderId: { type: String, required: true, unique: true, index: true },
    razorpayPaymentId: { type: String, default: "" },
    razorpaySignature: { type: String, default: "" },
    status: {
      type: String,
      enum: ["created", "paid", "failed"],
      default: "created",
      index: true,
    },
    timezone: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Donation =
  (models.Donation as mongoose.Model<IDonation> | undefined) ??
  model<IDonation>("Donation", DonationSchema);
