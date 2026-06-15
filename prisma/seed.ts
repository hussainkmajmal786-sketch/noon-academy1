import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Noon Virtual Moral School…");

  const pass = await bcrypt.hash("password123", 10);

  // --- Habits ---
  const habits = [
    { key: "prayer", label: "Prayed all five Salah", icon: "🕌", xpReward: 20 },
    { key: "quran", label: "Read Qur'an", icon: "📖", xpReward: 15 },
    { key: "help_parents", label: "Helped my parents", icon: "🤝", xpReward: 10 },
    { key: "good_deed", label: "Did a good deed", icon: "🌟", xpReward: 10 },
    { key: "charity", label: "Gave charity (sadaqah)", icon: "💝", xpReward: 10 },
    { key: "time_mgmt", label: "Managed my time well", icon: "⏰", xpReward: 8 },
    { key: "screen_time", label: "Limited screen time", icon: "📵", xpReward: 8 },
  ];
  for (const h of habits) {
    await db.habit.upsert({ where: { key: h.key }, update: h, create: h });
  }

  // --- Badges ---
  const badges = [
    { key: "first_step", name: "First Step", description: "Earned your first XP", icon: "🌱", xpThreshold: 1 },
    { key: "rising_star", name: "Rising Star", description: "Reached 200 XP", icon: "⭐", xpThreshold: 200 },
    { key: "devoted", name: "Devoted", description: "Reached 500 XP", icon: "🏅", xpThreshold: 500 },
    { key: "scholar", name: "Scholar", description: "Reached 1000 XP", icon: "🎓", xpThreshold: 1000 },
  ];
  for (const b of badges) {
    await db.badge.upsert({ where: { key: b.key }, update: b, create: b });
  }

  // --- Admin ---
  await db.user.upsert({
    where: { email: "admin@noonschool.academy" },
    update: {},
    create: {
      name: "Noon Admin",
      email: "admin@noonschool.academy",
      passwordHash: pass,
      role: "ADMIN",
    },
  });

  // --- Teacher ---
  const teacher = await db.user.upsert({
    where: { email: "teacher@noonschool.academy" },
    update: {},
    create: {
      name: "Ustadh Ali",
      email: "teacher@noonschool.academy",
      passwordHash: pass,
      role: "TEACHER",
      teacherProfile: {
        create: { bio: "Certified Hafiz & Islamic studies teacher", isVerified: true },
      },
    },
  });

  // --- Student ---
  const student = await db.user.upsert({
    where: { email: "student@noonschool.academy" },
    update: {},
    create: {
      name: "Yusuf Khan",
      email: "student@noonschool.academy",
      passwordHash: pass,
      role: "STUDENT",
      studentProfile: {
        create: { gradeLevel: "Grade 5", programLevel: "BASIC", xp: 240, level: 2, streakDays: 4 },
      },
    },
    include: { studentProfile: true },
  });

  // --- Parent linked to the student ---
  const parent = await db.user.upsert({
    where: { email: "parent@noonschool.academy" },
    update: {},
    create: {
      name: "Khan Family",
      email: "parent@noonschool.academy",
      passwordHash: pass,
      role: "PARENT",
      parentProfile: { create: {} },
    },
    include: { parentProfile: true },
  });

  if (parent.parentProfile && student.studentProfile) {
    await db.parentChild
      .create({
        data: {
          parentId: parent.parentProfile.id,
          studentId: student.studentProfile.id,
        },
      })
      .catch(() => {});
  }

  // --- Courses ---
  const courses = [
    {
      title: "Basic Level — Arabic & Qur'an Foundation",
      description: "Arabic alphabet, pronunciation, reading & writing, plus recitation and memorization of key surahs with Tajweed.",
      category: "QURAN_STUDIES" as const,
      level: "BASIC" as const,
      durationText: "8 months",
      priceCents: 0,
    },
    {
      title: "Islamic Character Development",
      description: "Essential Islamic manners, values, duas, and moral lessons for everyday life.",
      category: "CHARACTER_BUILDING" as const,
      level: "BASIC" as const,
      durationText: "8 months",
      priceCents: 49900,
    },
    {
      title: "Mid Level — Beliefs, Seerah & Fiqh",
      description: "In-depth study of Islamic beliefs, the Seerah of the Prophet ﷺ, and the Fiqh of Wudu and Salah.",
      category: "ISLAMIC_STUDIES" as const,
      level: "MID" as const,
      durationText: "1½ years",
      priceCents: 99900,
    },
    {
      title: "Qur'an with Tajweed",
      description: "Learn correct Qur'an recitation under certified Huffaz with a focus on accuracy and fluency.",
      category: "QURAN_STUDIES" as const,
      level: "MID" as const,
      durationText: "Ongoing",
      priceCents: 79900,
    },
    {
      title: "Life Skills & Leadership",
      description: "Communication, time management, and Islamic leadership for young learners.",
      category: "LIFE_SKILLS" as const,
      level: "HIGHER_1" as const,
      durationText: "1 year",
      priceCents: 59900,
    },
    {
      title: "Thajheez — Islamic Funeral Rites",
      description: "A practical guide to Islamic burial practices, funeral rites, and proper condolence etiquette.",
      category: "ISLAMIC_STUDIES" as const,
      level: "HIGHER_2" as const,
      durationText: "Short course",
      priceCents: 39900,
    },
  ];

  for (const [i, c] of courses.entries()) {
    const slug = c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const course = await db.course.upsert({
      where: { slug },
      update: {},
      create: {
        ...c,
        slug,
        published: true,
        instructorId: teacher.id,
        modules: {
          create: [
            {
              title: "Introduction",
              order: 0,
              lessons: {
                create: [
                  { title: "Welcome & overview", type: "VIDEO", order: 0, durationSec: 480 },
                  { title: "Course notes", type: "NOTES", order: 1, contentMd: "# Notes\nKey points for this module." },
                ],
              },
            },
          ],
        },
      },
    });

    // enroll the demo student in the first two courses
    if (i < 2) {
      await db.enrollment
        .upsert({
          where: { userId_courseId: { userId: student.id, courseId: course.id } },
          update: {},
          create: { userId: student.id, courseId: course.id, progressPercent: i === 0 ? 35 : 10 },
        })
        .catch(() => {});
    }
  }

  console.log("✅ Seed complete.");
  console.log("   Logins (password: password123):");
  console.log("   • admin@noonschool.academy");
  console.log("   • teacher@noonschool.academy");
  console.log("   • student@noonschool.academy");
  console.log("   • parent@noonschool.academy");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
