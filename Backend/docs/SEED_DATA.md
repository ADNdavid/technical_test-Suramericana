# Seed Data for Portfolio Backend

This guide explains how to seed the database with sample data.

## Manual Seeding via Admin Panel

### 1. Portfolio

1. Go to `http://localhost:1337/admin`
2. Click on **Portfolio** in the sidebar
3. Click **Create new entry**
4. Fill in:
   - **Name**: John Doe
   - **Profession**: Full Stack Developer
   - **Short Description**: Passionate about building scalable web applications with modern technologies. Specialized in React, Node.js, and cloud architecture.
5. Click **Save**
6. Click **Publish**

### 2. About Me

1. Click on **About Me** in the sidebar
2. Click **Create new entry**
3. Fill in:
   - **Biography**: Software engineer with 5+ years of experience in full-stack development. I love solving complex problems and creating beautiful, user-friendly applications. My journey in tech started with a passion for learning and hasn't stopped since. I'm always exploring new technologies and best practices to deliver exceptional results.
4. Click **Save**
5. Click **Publish**

### 3. Skills

Create the following skills:

**Skill 1:**
- Name: React
- Description: JavaScript library for building user interfaces
- Level: Expert

**Skill 2:**
- Name: Node.js
- Description: JavaScript runtime for building server-side applications
- Level: Advanced

**Skill 3:**
- Name: TypeScript
- Description: Typed superset of JavaScript
- Level: Advanced

**Skill 4:**
- Name: PostgreSQL
- Description: Advanced open source database
- Level: Intermediate

**Skill 5:**
- Name: Docker
- Description: Container platform for applications
- Level: Intermediate

**Skill 6:**
- Name: GraphQL
- Description: Query language for APIs
- Level: Intermediate

### 4. Projects

Create the following projects:

**Project 1:**
- Title: Portfolio Website
- Description: Personal portfolio built with React and Strapi CMS. Features responsive design, dark mode, and smooth animations.
- Technologies: ["React", "Strapi", "PostgreSQL", "Tailwind CSS"]
- URL: https://myportfolio.com
- GitHub: https://github.com/johndoe/portfolio
- Featured: Yes
- Completion Date: 2024-01-10
- Image: Upload a project screenshot

**Project 2:**
- Title: E-Commerce Platform
- Description: Full-stack e-commerce application with payment integration. Includes admin dashboard for inventory management and order tracking.
- Technologies: ["React", "Node.js", "MongoDB", "Stripe"]
- URL: https://myecommerce.com
- GitHub: https://github.com/johndoe/ecommerce
- Featured: Yes
- Completion Date: 2023-11-05
- Image: Upload a project screenshot

**Project 3:**
- Title: Task Management App
- Description: Collaborative task management application with real-time updates and team collaboration features.
- Technologies: ["React", "Firebase", "Material-UI"]
- URL: https://tasks.example.com
- GitHub: https://github.com/johndoe/task-manager
- Featured: No
- Completion Date: 2023-08-20
- Image: Upload a project screenshot

### 5. Contact

1. Click on **Contact** in the sidebar
2. Click **Create new entry**
3. Fill in:
   - **Email**: john@example.com
   - **LinkedIn**: https://linkedin.com/in/johndoe
   - **GitHub**: https://github.com/johndoe
   - **Twitter**: https://twitter.com/johndoe
   - **Phone**: +1 (555) 123-4567
   - **Location**: New York, USA
4. Click **Save**
5. Click **Publish**

---

## Programmatic Seeding (Optional)

Create a seed script at `src/seeders/seed.js`:

```javascript
'use strict';

const seedPortfolio = async (strapi) => {
  const portfolioEntry = await strapi.documents('api::portfolio.portfolio').create({
    data: {
      name: 'John Doe',
      profession: 'Full Stack Developer',
      shortDescription: 'Passionate about building scalable web applications...',
      publishedAt: new Date(),
    },
  });
  console.log('Portfolio seeded:', portfolioEntry);
};

const seedAboutMe = async (strapi) => {
  const aboutEntry = await strapi.documents('api::about-me.about-me').create({
    data: {
      biography: 'Software engineer with 5+ years of experience...',
      publishedAt: new Date(),
    },
  });
  console.log('About Me seeded:', aboutEntry);
};

const seedSkills = async (strapi) => {
  const skills = [
    { name: 'React', level: 'Expert' },
    { name: 'Node.js', level: 'Advanced' },
    { name: 'TypeScript', level: 'Advanced' },
  ];

  for (const skill of skills) {
    await strapi.documents('api::skill.skill').create({
      data: {
        ...skill,
        publishedAt: new Date(),
      },
    });
  }
  console.log('Skills seeded');
};

module.exports = {
  seedPortfolio,
  seedAboutMe,
  seedSkills,
};
```

---

## Accessing Seeded Data via API

Once data is seeded and published, access it via:

### Portfolio
```bash
curl http://localhost:1337/api/portfolio
```

### Skills
```bash
curl http://localhost:1337/api/skills
```

### Projects
```bash
curl "http://localhost:1337/api/projects?populate=*"
```

### Contact
```bash
curl http://localhost:1337/api/contact
```

---

## Tips

- Always **Publish** entries after creation for them to appear in the public API
- Use **Draft** mode for content under development
- Add **Featured** flag to projects you want highlighted
- Images are automatically optimized with multiple sizes
- Use the **Rich Text** editor for formatted descriptions
