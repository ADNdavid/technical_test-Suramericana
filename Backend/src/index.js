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

      if (!hasAdmin) {
        strapi.log.info(
          "No admin users found. Creating default administrator...",
        );

        const firstName = process.env.ADMIN_FIRST_NAME || "Admin";
        const lastName = process.env.ADMIN_LAST_NAME || "Global";
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password) {
          strapi.log.error(
            "❌ Skipping admin creation: ADMIN_EMAIL and ADMIN_PASSWORD must be defined in your .env file",
          );
        } else {
          const superAdminRole = await strapi
            .service("admin::role")
            .getSuperAdmin();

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
    // 2. CORE PERMISSIONS & USER CONFIG
    // =========================================================================
    try {
      strapi.log.info('⚙️ Checking and configuring core API permissions...');

      // Fetch existing roles from the system
      const roles = await strapi.entityService.findMany('plugin::users-permissions.role');
      const publicRole = roles.find(r => r.type === 'public');
      const authenticatedRole = roles.find(r => r.type === 'authenticated');

      if (!publicRole || !authenticatedRole) {
        throw new Error('Core roles (public or authenticated) could not be resolved.');
      }

      // Define permissions mapping to execute automatically on bootstrap
      const permissionsToEnable = [
        {
          roleId: publicRole.id,
          action: 'plugin::users-permissions.auth.callback', // Allows /api/auth/local login
        },
        {
          roleId: authenticatedRole.id,
          action: 'api::project.project.find',
        },
        {
          roleId: authenticatedRole.id,
          action: 'api::project.project.findOne',
        },
        {
          roleId: authenticatedRole.id,
          action: 'api::about-me.about-me.find',
        },
        {
          roleId: authenticatedRole.id,
          action: 'api::portfolio.portfolio.find',
        },
        {
          roleId: authenticatedRole.id,
          action: 'api::portfolio.portfolio.findOne',
        },
        {
          roleId: authenticatedRole.id,
          action: 'api::skill.skill.find',
        },
        {
          roleId: authenticatedRole.id,
          action: 'api::contact.contact.find',
        }
      ];

      // Sync and create missing permissions
      for (const perm of permissionsToEnable) {
        const existingPermission = await strapi.db.query('plugin::users-permissions.permission').findOne({
          where: {
            role: perm.roleId,
            action: perm.action,
          },
        });

        if (!existingPermission) {
          await strapi.db.query('plugin::users-permissions.permission').create({
            data: {
              action: perm.action,
              role: perm.roleId,
            },
          });
          strapi.log.info(`✔️ Permission granted: ${perm.action}`);
        }
      }

      strapi.log.info('🚀 Permissions successfully synchronized.');

      // =========================================================================
      // 3. AUTOMATIC SERVICE USER CREATION (Frontend App Client)
      // =========================================================================
      strapi.log.info('👤 Checking service account user status...');
      
      // Make sure to use the exact values set in your React Frontend's .env file
      const serviceEmail = process.env.SERVICE_EMAIL;
      const servicePassword = process.env.SERVICE_PASSWORD;
      
      const userExists = await strapi.db.query('plugin::users-permissions.user').findOne({
        where: { email: serviceEmail }
      });

      if (!userExists) {
        strapi.log.info(`No service user found. Creating account for: ${serviceEmail}`);
        await strapi.entityService.create('plugin::users-permissions.user', {
          data: {
            username: 'frontend_service',
            email: serviceEmail.trim().toLowerCase(),
            password: servicePassword,
            provider: 'local',
            confirmed: true,
            blocked: false,
            role: authenticatedRole.id, // Assigns the authenticated role with synchronized permissions
          }
        });
        strapi.log.info('✔️ Service user created successfully.');
      } else {
        strapi.log.info('Service account user already exists.');
      }

    } catch (error) {
      strapi.log.error('❌ Error during permissions or service user sync:', error.message);
    }

    // =========================================================================
    // 4. DATA SEEDING LOGIC
    // =========================================================================
    const loadSeed = async (uid, fileName, isSingleType = false) => {
      try {
        const filePath = path.join(__dirname, `./data/${fileName}`);

        if (!fs.existsSync(filePath)) {
          strapi.log.warn(`File not Found: ${filePath}`);
          return;
        }

        const rawData = fs.readFileSync(filePath, "utf8");
        const seedData = JSON.parse(rawData);

        if (isSingleType) {
          // --- SINGLE TYPE LOGIC ---
          const existing = await strapi.db.query(uid).findOne({});

          if (!existing) {
            strapi.log.info(`Loading Single Type Seed for ${uid}...`);
            await strapi.db.query(uid).create({
              data: {
                ...seedData,
                publishedAt: new Date(),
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

    // Execute data seeding pipelines
    await loadSeed("api::about-me.about-me", "about-me.json", true);
    await loadSeed("api::portfolio.portfolio", "portfolios.json");
    await loadSeed("api::contact.contact", "contacts.json");
    await loadSeed("api::skill.skill", "skills.json");
    await loadSeed("api::project.project", "projects.json");
  },
};