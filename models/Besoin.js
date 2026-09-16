import mongoose from "mongoose";
import { CATEGORIES } from "../lib/categories.js";

const BesoinSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, "Le titre est requis"],
      trim: true,
      maxlength: [100, "Le titre ne peut pas dépasser 100 caractères"],
    },
    description: {
      type: String,
      required: [true, "La description est requise"],
      trim: true,
    },
    categorie: {
      type: String,
      required: [true, "La catégorie est requise"],
      enum: CATEGORIES.map((c) => c.slug),
    },
    ville: {
      type: String,
      required: [true, "La ville est requise"],
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    savedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    status: {
      type: String,
      enum: ["ouvert", "termine"],
      default: "ouvert",
    },
    urgent: { type: Boolean, default: false },
  },
  { timestamps: true },
);

BesoinSchema.index({ createdAt: -1 });

// Pattern obligatoire avec le hot reload de Next.js
export default mongoose.models.Besoin || mongoose.model("Besoin", BesoinSchema);
