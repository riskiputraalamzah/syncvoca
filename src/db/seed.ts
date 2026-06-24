import { prisma } from './prisma.js'

const roleSeeds = [
  ['role-siswa', 'siswa', 'Siswa'],
  ['role-guru', 'guru', 'Guru'],
  ['role-orang-tua', 'orang-tua', 'Orang Tua'],
  ['role-dudi', 'dudi', 'DUDI'],
  ['role-admin', 'admin', 'Admin'],
] as const

async function upsertUserRole(userId: string, roleId: string) {
  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId,
        roleId,
      },
    },
    update: {},
    create: {
      userId,
      roleId,
    },
  })
}

async function main() {
  for (const [id, code, label] of roleSeeds) {
    await prisma.role.upsert({
      where: { code },
      update: { label },
      create: {
        id,
        code,
        label,
        description: `Role ${label} SyncVoca Journey.`,
      },
    })
  }

  const school = await prisma.school.upsert({
    where: { id: 'school-smk-inklusi-pilot' },
    update: {},
    create: {
      id: 'school-smk-inklusi-pilot',
      name: 'SMK Inklusi Pilot',
      type: 'SMK Inklusi',
      location: 'Sidoarjo',
      status: 'active',
      summary: 'Sekolah pilot untuk alur vokasi inklusif dan dashboard guru.',
    },
  })

  const company = await prisma.company.upsert({
    where: { id: 'company-techcorp' },
    update: {},
    create: {
      id: 'company-techcorp',
      name: 'TechCorp Indonesia',
      industry: 'Administrasi Data',
      location: 'Sidoarjo / Remote',
      status: 'active',
      summary: 'Mitra DUDI untuk validasi data entry dan lowongan remote.',
    },
  })

  const studentUser = await prisma.user.upsert({
    where: { email: 'nadia@student.syncvoca.demo' },
    update: {},
    create: {
      id: 'user-student-nadia',
      email: 'nadia@student.syncvoca.demo',
      name: 'Nadia Putri',
      status: 'active',
      schoolId: school.id,
    },
  })

  const teacherUser = await prisma.user.upsert({
    where: { email: 'rina@guru.syncvoca.demo' },
    update: {},
    create: {
      id: 'user-teacher-rina',
      email: 'rina@guru.syncvoca.demo',
      name: 'Bu Rina Wulandari',
      status: 'active',
      schoolId: school.id,
    },
  })

  const parentUser = await prisma.user.upsert({
    where: { email: 'ahmad@parent.syncvoca.demo' },
    update: {},
    create: {
      id: 'user-parent-ahmad',
      email: 'ahmad@parent.syncvoca.demo',
      name: 'Bapak Ahmad',
      status: 'active',
      schoolId: school.id,
    },
  })

  const dudiUser = await prisma.user.upsert({
    where: { email: 'admin@techcorp.syncvoca.demo' },
    update: {},
    create: {
      id: 'user-dudi-techcorp',
      email: 'admin@techcorp.syncvoca.demo',
      name: 'Admin TechCorp',
      status: 'active',
      companyId: company.id,
    },
  })

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@syncvoca.demo' },
    update: {},
    create: {
      id: 'user-platform-admin',
      email: 'admin@syncvoca.demo',
      name: 'Admin SyncVoca',
      status: 'active',
    },
  })

  await upsertUserRole(studentUser.id, 'role-siswa')
  await upsertUserRole(teacherUser.id, 'role-guru')
  await upsertUserRole(parentUser.id, 'role-orang-tua')
  await upsertUserRole(dudiUser.id, 'role-dudi')
  await upsertUserRole(adminUser.id, 'role-admin')

  const studentProfile = await prisma.studentProfile.upsert({
    where: { userId: studentUser.id },
    update: {},
    create: {
      id: 'student-nadia',
      userId: studentUser.id,
      schoolId: school.id,
      displayName: 'Nadia Putri',
      portfolioHeadline:
        'Kandidat vokasi inklusif untuk tugas data, logika, dan administrasi ringan.',
      status: 'active',
    },
  })

  await prisma.parentStudentLink.upsert({
    where: {
      parentUserId_studentProfileId: {
        parentUserId: parentUser.id,
        studentProfileId: studentProfile.id,
      },
    },
    update: {},
    create: {
      parentUserId: parentUser.id,
      studentProfileId: studentProfile.id,
      relationship: 'ayah',
      status: 'active',
    },
  })

  await prisma.accessibilityPreference.upsert({
    where: {
      studentProfileId_key: {
        studentProfileId: studentProfile.id,
        key: 'instruction_mode',
      },
    },
    update: { value: 'visual_step_by_step' },
    create: {
      studentProfileId: studentProfile.id,
      key: 'instruction_mode',
      value: 'visual_step_by_step',
    },
  })

  await prisma.disabilityProfile.upsert({
    where: { studentProfileId: studentProfile.id },
    update: {},
    create: {
      studentProfileId: studentProfile.id,
      supportSummary:
        'Instruksi bertahap, target harian terukur, dan lingkungan kerja minim distraksi.',
      sensitiveNotes:
        'Data ini sensitif dan tidak boleh dibuka ke DUDI tanpa dasar akses.',
    },
  })

  const indicators = [
    ['indicator-accuracy', 'accuracy', 'Ketelitian', 'Vokasi'],
    ['indicator-logic', 'logic', 'Logika', 'Kognitif'],
    ['indicator-consistency', 'consistency', 'Konsistensi', 'Vokasi'],
  ] as const

  for (const [id, code, label, domain] of indicators) {
    await prisma.competencyIndicator.upsert({
      where: { code },
      update: { label, domain, status: 'active' },
      create: {
        id,
        code,
        label,
        domain,
        description: `Indikator ${label} untuk bukti kompetensi vokasi.`,
        status: 'active',
      },
    })
  }

  const game = await prisma.game.upsert({
    where: { code: 'logic-quest' },
    update: {},
    create: {
      id: 'game-logic-quest',
      code: 'logic-quest',
      title: 'Logic Quest',
      category: 'Simulasi Logika Kerja',
      status: 'active',
      summary: 'Game MVP untuk logika, ketelitian, dan konsistensi kerja.',
    },
  })

  for (const indicatorId of [
    'indicator-accuracy',
    'indicator-logic',
    'indicator-consistency',
  ]) {
    await prisma.gameIndicator.upsert({
      where: {
        gameId_indicatorId: {
          gameId: game.id,
          indicatorId,
        },
      },
      update: {},
      create: {
        gameId: game.id,
        indicatorId,
        weight: 1,
      },
    })
  }

  const session = await prisma.gameSession.upsert({
    where: { id: 'seed-session-logic-quest-1' },
    update: {},
    create: {
      id: 'seed-session-logic-quest-1',
      gameId: game.id,
      studentProfileId: studentProfile.id,
      startedAt: new Date('2026-06-22T09:30:00.000Z'),
      completedAt: new Date('2026-06-22T09:38:00.000Z'),
      totalQuestions: 5,
      correctAnswers: 5,
      totalScore: 100,
    },
  })

  for (const [indicatorId, value] of [
    ['indicator-accuracy', 95],
    ['indicator-logic', 92],
    ['indicator-consistency', 88],
  ] as const) {
    await prisma.competencyScore.upsert({
      where: {
        sessionId_indicatorId: {
          sessionId: session.id,
          indicatorId,
        },
      },
      update: { value },
      create: {
        sessionId: session.id,
        indicatorId,
        value,
      },
    })
  }

  await prisma.teacherNote.upsert({
    where: { id: 'seed-note-nadia-1' },
    update: {},
    create: {
      id: 'seed-note-nadia-1',
      studentProfileId: studentProfile.id,
      authorUserId: teacherUser.id,
      category: 'strength',
      priority: 'medium',
      observation:
        'Nadia mampu menyelesaikan pola Logic Quest dengan instruksi visual singkat.',
      recommendation:
        'Pertahankan instruksi bertahap dan gunakan contoh visual sebelum sesi dimulai.',
      nextAction: 'Lanjutkan simulasi data entry dengan format kode pendek.',
      visibility: 'internal',
    },
  })

  await prisma.portfolio.upsert({
    where: { id: 'portfolio-nadia-demo' },
    update: {},
    create: {
      id: 'portfolio-nadia-demo',
      studentProfileId: studentProfile.id,
      readinessScore: 93,
      readinessLevel: 'Siap validasi DUDI',
      publicSummary:
        'Portofolio menampilkan data kompetensi dari simulasi karier tanpa detail medis.',
      supportSummary:
        'Instruksi kerja jelas, bertahap, dan target harian terukur.',
      status: 'published',
    },
  })

  const jobPosting = await prisma.jobPosting.upsert({
    where: { id: 'job-data-entry-admin' },
    update: {},
    create: {
      id: 'job-data-entry-admin',
      companyId: company.id,
      title: 'Data Entry Admin',
      workMode: 'Remote',
      location: 'Sidoarjo / Remote',
      status: 'active',
      description:
        'Membantu input data sederhana, pengecekan kode, dan validasi dokumen internal.',
    },
  })

  for (const indicatorId of ['indicator-accuracy', 'indicator-consistency']) {
    await prisma.jobCompetencyNeed.upsert({
      where: {
        jobPostingId_indicatorId: {
          jobPostingId: jobPosting.id,
          indicatorId,
        },
      },
      update: {},
      create: {
        jobPostingId: jobPosting.id,
        indicatorId,
        priority: 1,
      },
    })
  }

  for (const tag of ['Instruksi bertahap', 'Target harian terukur']) {
    await prisma.jobSupportTag.upsert({
      where: {
        jobPostingId_tag: {
          jobPostingId: jobPosting.id,
          tag,
        },
      },
      update: {},
      create: {
        jobPostingId: jobPosting.id,
        tag,
      },
    })
  }

  await prisma.industryValidation.upsert({
    where: { id: 'validation-nadia-techcorp-1' },
    update: {},
    create: {
      id: 'validation-nadia-techcorp-1',
      studentProfileId: studentProfile.id,
      companyId: company.id,
      reviewerUserId: dudiUser.id,
      indicatorId: 'indicator-accuracy',
      status: 'issued',
      sealCode: 'SYNC-SEAL-NADIA-001',
      notes: 'Ketelitian memenuhi kebutuhan awal Data Entry Admin.',
    },
  })

  console.log('Seed data inserted.')
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
