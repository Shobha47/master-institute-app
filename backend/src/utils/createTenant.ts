// utils/createTenant.ts
import { exec } from "child_process";
import { Client } from "pg";
import { centralPrisma } from "../prisma-client/central-client";
import { getTenantPrisma } from "../prisma-client/tenant-client";
import dotenv from "dotenv";
import path from "path";
import bcrypt from "bcryptjs";
import { EmailAlreadyExistsError } from "../errors/EmailAlreadyExistsError";

dotenv.config({ path: "./prisma/central/.env" });

const schemaPath = path.resolve(
  __dirname,
  "../../prisma/institute/schema.prisma"
);

export async function createTenant(
  instituteName: string,
  email: string,
  password: string
) {
  // ✅ Step 0: Check if email already exists
  const existingTenant = await centralPrisma.tenant.findUnique({
    where: { email },
  });

  if (existingTenant) {
    console.log(
      `A tenant with email "${email}" already exists. Database cannot be created with "${email} Id. Use another email"`
    );

    //throw new Error(`A tenant with email "${email}" already exists. Database cannot be created with "${email} Id. Use another email"`);
    throw new EmailAlreadyExistsError(email);
  }

  const dbName = `tenant_${instituteName
    .toLowerCase()
    .replace(/\s/g, "_")}_${Date.now()}`;
  const dbUrl = `postgresql://postgres:8262@localhost:5432/${dbName}`;

  // 1. Create the tenant database
  const admin = new Client({
    user: "postgres",
    password: "8262",
    host: "localhost",
    port: 5432,
    database: "postgres",
  });

  await admin.connect();
  await admin.query(`CREATE DATABASE "${dbName}";`);
  await admin.end();
  console.log(`✅ Created database ${dbName}`);

  // 2. Run Prisma migrations
  await new Promise((resolve, reject) => {
    exec(
      `npx cross-env DATABASE_URL="${dbUrl}" npx prisma migrate deploy --schema=${schemaPath}`,
      (err, stdout, stderr) => {
        if (err) {
          console.error(stderr);
          reject(err);
        } else {
          console.log(stdout);
          resolve(true);
        }
      }
    );
  });

  console.log(`✅ Database migration is Successful ${dbUrl}`);

  console.log(
    `✅ Run this cmd to open studio: npx cross-env DATABASE_URL="${dbUrl}" npx prisma studio --schema=${schemaPath}`
  );

  // 3. Store tenant info in central DB
  const hashedPassword = await bcrypt.hash(password, 10);
  // await centralPrisma.tenant.create({
  //   data: {
  //     name: instituteName,
  //     email,
  //     password: hashedPassword,
  //   },
  // });
  console.log(`✅ Tenant "${instituteName}" saved in central DB`);

  // 4. Create ClientAdmin in tenant DB
  const tenantPrisma = getTenantPrisma(dbUrl);

  // await tenantPrisma.clientAdmin.create({
  //   data: {
  //     name: instituteName,
  //     email,
  //     password: hashedPassword,
  //     instituteName,
  //     customDomain,
  //   },
  // });

  //4.1 Create Admin (primary user) For (RBAC)
  await tenantPrisma.clientAdmin.create({
    data: {
      name: `${instituteName} Admin`,
      email,
      password: hashedPassword,
      instituteName,

      role: "ADMIN", // ✅ ADD ROLE FIELD
    },
  });
  console.log(`✅ Admin "${email}" created in tenant DB`);

  // 4.2 Create default Teacher
  await tenantPrisma.clientAdmin.create({
    data: {
      name: "Front Desk",
      email: `frontdesk@${"example.com"}`,
      password: await bcrypt.hash("frontdesk123", 10),
      instituteName,
      role: "FRONT_DESK",
    },
  });
  console.log(`✅ Default FRONT_DESK created`);

  // 4.3 Create default Management
  await tenantPrisma.clientAdmin.create({
    data: {
      name: "Faculty",
      email: `faculty@${"example.com"}`,
      password: await bcrypt.hash("faculty123", 10),
      instituteName,
      role: "FACULTY",
    },
  });
  console.log(`✅ Default FACULTY created`);

  // 4.4 Create default Management
  await tenantPrisma.clientAdmin.create({
    data: {
      name: "Accountant",
      email: `accountant@${"example.com"}`,
      password: await bcrypt.hash("accountant123", 10),
      instituteName,

      role: "ACCOUNTANT",
    },
  });
  console.log(`✅ Default ACCOUNTANT created`);

  // 4.5 Create default Management
  await tenantPrisma.clientAdmin.create({
    data: {
      name: "View Only",
      email: `viewonly@${"example.com"}`,
      password: await bcrypt.hash("viewonly123", 10),
      instituteName,

      role: "VIEW_ONLY",
    },
  });
  console.log(`✅ Default VIEW_ONLY created`);

  // ADMIN
  // FRONT_DESK
  // FACULTY
  // ACCOUNTANT
  // VIEW_ONLY

  // Add this in schema
  // model ClientAdmin {
  //   id            String   @id @default(uuid())
  //   name          String
  //   email         String   @unique
  //   password      String
  //   instituteName String
  //   customDomain  String?
  //   createdAt     DateTime @default(now())
  //   role          Role     @default(ADMIN) // 👈 Add this

  //   courses   Course[]
  //   students  Student[]
  //   enquiries Enquiry[] @relation("AdminToEnquiries")
  //   notifications Notification[]
  // }

  // enum Role {
  //   ADMIN
  //   TEACHER
  //   MANAGEMENT
  // }

  console.log(`✅ ClientAdmin "${email}" created in tenant DB`);

  return { dbName, dbUrl, email, password };
}
