import mongoose from "mongoose";

/* Messages du formulaire de contact (Server Action au Jour 3). */
const MessageSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export default mongoose.models.Message || mongoose.model("Message", MessageSchema);
