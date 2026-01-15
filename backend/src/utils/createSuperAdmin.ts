import { centralPrisma } from "../prisma-client/central-client";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config({ path: "./prisma/central/.env" });

async function createSuperAdmin() {
  const name = "Master Admin";
  const email = "super@master.com";
  const password = "master123";
  const role = "SUPER_ADMIN";

  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create SuperAdmin in DB
    const admin = await centralPrisma.superAdmin.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    console.log("✅ SuperAdmin created:", admin);
  } catch (error: any) {
    if (error.code === "P2002") {
      console.error("❌ SuperAdmin with this email already exists.");
    } else {
      console.error("❌ Error creating SuperAdmin:", error);
    }
  } finally {
    await centralPrisma.$disconnect();
  }
}

createSuperAdmin();
