import mongoose from "mongoose";

/*
 * Les utilisateurs sont créés et gérés par Better Auth (collection `user`).
 * Ce modèle est une VUE Mongoose en lecture sur cette collection : il permet
 * `populate("createdBy", "name")` depuis Besoin. Ne jamais créer/modifier
 * un utilisateur via ce modèle — passer par Better Auth.
 */
const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    image: String,
  },
  { collection: "user", timestamps: true },
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
