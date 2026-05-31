'use strict';

const fs = require('fs');
const path = require('path');

module.exports = {
  register(/*{ strapi }*/) {},

  async bootstrap({ strapi }) {
    
    const loadSeed = async (uid, fileName) => {
      try {
        const count = await strapi.db.query(uid).count();
        if (count === 0) {
          strapi.log.info(`Loading Seed for ${uid}...`);
          const filePath = path.join(__dirname, `./data/${fileName}`);
          
          if (!fs.existsSync(filePath)) {
            strapi.log.warn(`File not Found: ${filePath}`);
            return;
          }

          const rawData = fs.readFileSync(filePath, 'utf8');
          const items = JSON.parse(rawData);

          for (const item of items) {
            await strapi.db.query(uid).create({
              data: { ...item, publishedAt: new Date() }
            });
          }
          strapi.log.info(`Success loading seeds ${uid}`);
        }
      } catch (error) {
        strapi.log.error(`Error loading seeds ${uid}:`, error.message);
      }
    };

    await loadSeed('api::portfolio.portfolio', 'portfolios.json');
    await loadSeed('api::contact.contact', 'contacts.json');
    await loadSeed('api::skill.skill', 'skills.json');
    await loadSeed('api::project.project', 'projects.json');
  },
};
