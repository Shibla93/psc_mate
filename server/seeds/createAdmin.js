import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { User } from "../models/User.js";

const [emailArg, passwordArg, nameArg] = process.argv.slice(2);

const run = async () => {
  if (!emailArg || !passwordArg) {
    console.error(
      "Usage: npm run seed:admin -- <email> <password> [fullName]"
    );
    process.exit(1);
  }

  await connectDB();

  const email = emailArg.trim().toLowerCase();
  let user = await User.findOne({ email });

  if (user) {
    user.role = "admin";
    user.isActive = true;
    if (nameArg) user.name = nameArg.trim();
    user.password = passwordArg;
    await user.save();
    console.log(`Promoted/updated admin account: ${email}`);
  } else {
    user = await User.create({
      name: (nameArg || "PSC Mate Admin").trim(),
      email,
      password: passwordArg,
      role: "admin",
      isActive: true,
    });
    console.log(`Created admin account: ${email}`);
  }

  await mongoose.connection.close();
};

run().catch(async (err) => {
  console.error("Failed to create admin:", err.message);
  await mongoose.connection.close();
  process.exit(1);
});
