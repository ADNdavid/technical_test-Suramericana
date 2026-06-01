"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
  register(/*{ strapi }*/) {},

  async bootstrap({ strapi }) {
    // =========================================================================
    // 1. AUTOMATIC ADMIN USER CREATION
    // =========================================================================
    try {
      const adminService = strapi.service("admin::user");
      const hasAdmin = await adminService.exists();

      // If no admin users exist in the database, create the default one
      if (!hasAdmin) {
        strapi.log.info(
          "No admin users found. Creating default administrator...",
        );

        // Fetch credentials from environment variables (.env)
        const firstName = process.env.ADMIN_FIRST_NAME || "Admin";
        const lastName = process.env.ADMIN_LAST_NAME || "Global";
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password) {
          strapi.log.error(
            "❌ Skipping admin creation: ADMIN_EMAIL and ADMIN_PASSWORD must be defined in your .env file",
          );
        } else {
          // Fetch the default Super Admin role ID
          const superAdminRole = await strapi
            .service("admin::role")
            .getSuperAdmin();

          // Create the admin user and assign the Super Admin role
          await adminService.create({
            firstName,
            lastName,
            email,
            password,
            roles: [superAdminRole.id],
            isActive: true,
          });

          strapi.log.info(`✅ Admin user (${email}) created successfully.`);
        }
      } else {
        strapi.log.info("Admin users already exist in the database.");
      }
    } catch (error) {
      strapi.log.error("❌ Error during admin user creation:", error.message);
    }

    // =========================================================================
    // 2. DATA SEEDING LOGIC
    // =========================================================================
    const loadSeed = async (uid, fileName, isSingleType = false) => {
      try {
        const filePath = path.join(__dirname, `./data/${fileName}`);

        // Verify if the seed JSON file exists
        if (!fs.existsSync(filePath)) {
          strapi.log.warn(`File not Found: ${filePath}`);
          return;
        }

        // Read and parse the JSON file data
        const rawData = fs.readFileSync(filePath, "utf8");
        const seedData = JSON.parse(rawData);

        if (isSingleType) {
          // --- SINGLE TYPE LOGIC ---
          // Using db.query avoids the i18n middleware crash during the initial existence check
          const existing = await strapi.db.query(uid).findOne({});

          if (!existing) {
            strapi.log.info(`Loading Single Type Seed for ${uid}...`);
            await strapi.db.query(uid).create({
              data: {
                ...seedData,
                publishedAt: new Date(), // Automatically publishes the single type entry
              },
            });
            strapi.log.info(`Success loading single type seed ${uid}`);
          }
        } else {
          // --- COLLECTION TYPE LOGIC ---
          const count = await strapi.entityService.count(uid);
          if (count === 0) {
            strapi.log.info(`Loading Collection Seed for ${uid}...`);
            for (const item of seedData) {
              await strapi.entityService.create(uid, {
                data: {
                  ...item,
                  publishedAt: new Date(),
                },
              });
            }
            strapi.log.info(`Success loading collection seeds ${uid}`);
          }
        }
      } catch (error) {
        strapi.log.error(`Error loading seeds ${uid}:`, error.message);
        console.dir(error, { depth: null });
      }
    };

    // Execute seed loading (Notice the third parameter set to 'true' for the Single Type)
    await loadSeed("api::about-me.about-me", "about-me.json", true);
    await loadSeed("api::portfolio.portfolio", "portfolios.json");
    await loadSeed("api::contact.contact", "contacts.json");
    await loadSeed("api::skill.skill", "skills.json");
    await loadSeed("api::project.project", "projects.json");
  },
};
