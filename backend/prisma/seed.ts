import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Admin user
  const passwordHash = await bcrypt.hash('Admin@123456', 12);
  const admin = await prisma.adminUser.upsert({
    where: { email: 'admin@portfolio.dev' },
    update: {},
    create: {
      email: 'admin@portfolio.dev',
      passwordHash,
      name: 'Portfolio Admin',
      role: 'SUPER_ADMIN',
    },
  });
  console.log('✅ Admin user:', admin.email);

  // Profile
  await prisma.profile.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      fullName: 'Your Full Name',
      title: 'Full Stack Developer',
      tagline: 'Building modern web experiences',
      bio: 'I am a passionate full-stack developer with expertise in building scalable web applications. I love clean code, beautiful UIs, and solving complex problems with elegant solutions.',
      email: 'hello@yourportfolio.dev',
      phone: '+1 (555) 000-0000',
      whatsapp: '+1 (555) 000-0000',
      telegram: '@yourusername',
      location: 'San Francisco, CA',
      yearsExperience: 5,
      availableForWork: true,
    },
  });
  console.log('✅ Profile seeded');

  // Skill categories
  const categories = [
    { name: 'Frontend', sortOrder: 1 },
    { name: 'Backend', sortOrder: 2 },
    { name: 'Database', sortOrder: 3 },
    { name: 'DevOps & Tools', sortOrder: 4 },
  ];

  for (const cat of categories) {
    await prisma.skillCategory.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    });
  }

  const catMap = await prisma.skillCategory.findMany().then(cs =>
    cs.reduce((acc, c) => { acc[c.name] = c.id; return acc; }, {} as Record<string, string>)
  );

  // Skills
  const skills = [
    { name: 'React', level: 92, categoryId: catMap['Frontend'], color: '#61DAFB', sortOrder: 1 },
    { name: 'Next.js', level: 90, categoryId: catMap['Frontend'], color: '#000000', sortOrder: 2 },
    { name: 'TypeScript', level: 88, categoryId: catMap['Frontend'], color: '#3178C6', sortOrder: 3 },
    { name: 'Tailwind CSS', level: 95, categoryId: catMap['Frontend'], color: '#06B6D4', sortOrder: 4 },
    { name: 'Three.js', level: 75, categoryId: catMap['Frontend'], color: '#000000', sortOrder: 5 },
    { name: 'Node.js', level: 88, categoryId: catMap['Backend'], color: '#339933', sortOrder: 1 },
    { name: 'NestJS', level: 85, categoryId: catMap['Backend'], color: '#E0234E', sortOrder: 2 },
    { name: 'REST APIs', level: 90, categoryId: catMap['Backend'], color: '#FF6B6B', sortOrder: 3 },
    { name: 'PostgreSQL', level: 82, categoryId: catMap['Database'], color: '#4169E1', sortOrder: 1 },
    { name: 'Prisma', level: 85, categoryId: catMap['Database'], color: '#2D3748', sortOrder: 2 },
    { name: 'MongoDB', level: 78, categoryId: catMap['Database'], color: '#47A248', sortOrder: 3 },
    { name: 'Docker', level: 75, categoryId: catMap['DevOps & Tools'], color: '#2496ED', sortOrder: 1 },
    { name: 'Git', level: 92, categoryId: catMap['DevOps & Tools'], color: '#F05032', sortOrder: 2 },
    { name: 'Vercel', level: 88, categoryId: catMap['DevOps & Tools'], color: '#000000', sortOrder: 3 },
  ];

  for (const skill of skills) {
    await prisma.skill.create({ data: skill }).catch(() => {});
  }
  console.log('✅ Skills seeded');

  // Social links
  const socialLinks = [
    { platform: 'github', url: 'https://github.com/yourusername', label: 'GitHub', isActive: true, sortOrder: 1 },
    { platform: 'linkedin', url: 'https://linkedin.com/in/yourusername', label: 'LinkedIn', isActive: true, sortOrder: 2 },
    { platform: 'telegram', url: 'https://t.me/yourusername', label: 'Telegram', isActive: true, sortOrder: 3 },
    { platform: 'twitter', url: 'https://twitter.com/yourusername', label: 'X / Twitter', isActive: true, sortOrder: 4 },
    { platform: 'facebook', url: 'https://facebook.com/yourusername', label: 'Facebook', isActive: false, sortOrder: 5 },
    { platform: 'instagram', url: 'https://instagram.com/yourusername', label: 'Instagram', isActive: false, sortOrder: 6 },
  ];

  for (const link of socialLinks) {
    await prisma.socialLink.create({ data: link }).catch(() => {});
  }
  console.log('✅ Social links seeded');

  // Website settings
  const settings = [
    { key: 'site_title', value: 'Portfolio — Full Stack Developer', type: 'string', group: 'general' },
    { key: 'site_description', value: 'Full Stack Developer specializing in React, Next.js, and Node.js', type: 'string', group: 'seo' },
    { key: 'site_keywords', value: 'developer,portfolio,react,nextjs,nodejs', type: 'string', group: 'seo' },
    { key: 'contact_email', value: 'hello@yourportfolio.dev', type: 'string', group: 'contact' },
    { key: 'hire_me_email', value: 'hire@yourportfolio.dev', type: 'string', group: 'contact' },
    { key: 'show_blog', value: 'true', type: 'boolean', group: 'features' },
    { key: 'show_hire_me', value: 'true', type: 'boolean', group: 'features' },
  ];

  for (const s of settings) {
    await prisma.websiteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }
  console.log('✅ Settings seeded');

  // Sample project
  await prisma.project.create({
    data: {
      title: 'Portfolio Website',
      slug: 'portfolio-website',
      description: 'A full-stack interactive 3D portfolio built with Next.js, NestJS, and Three.js. Features a dynamic admin dashboard for content management.',
      shortDesc: 'Full-stack 3D portfolio with admin dashboard',
      technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'Three.js', 'Tailwind CSS'],
      category: 'Web App',
      status: 'COMPLETED',
      githubUrl: 'https://github.com/yourusername/portfolio',
      liveUrl: 'https://yourportfolio.dev',
      featured: true,
      published: true,
    },
  }).catch(() => {});
  console.log('✅ Sample project seeded');

  console.log('\n🎉 Database seeded successfully!');
  console.log('📧 Admin email: admin@portfolio.dev');
  console.log('🔑 Admin password: Admin@123456');
  console.log('⚠️  Change password immediately after first login!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
