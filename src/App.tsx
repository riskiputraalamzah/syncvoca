import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import { LandingPage } from '@/pages/landing-page'

const PortalPage = lazy(() =>
  import('@/pages/portal-page').then((module) => ({
    default: module.PortalPage,
  })),
)

const RoleDashboardPage = lazy(() =>
  import('@/pages/role-dashboard-page').then((module) => ({
    default: module.RoleDashboardPage,
  })),
)

const LogicQuestPage = lazy(() =>
  import('@/pages/logic-quest-page').then((module) => ({
    default: module.LogicQuestPage,
  })),
)

const StudentPortfolioPage = lazy(() =>
  import('@/pages/student-portfolio-page').then((module) => ({
    default: module.StudentPortfolioPage,
  })),
)

const TeacherNotesPage = lazy(() =>
  import('@/pages/teacher-notes-page').then((module) => ({
    default: module.TeacherNotesPage,
  })),
)

const IndustryValidationPage = lazy(() =>
  import('@/pages/industry-validation-page').then((module) => ({
    default: module.IndustryValidationPage,
  })),
)

const GameHistoryPage = lazy(() =>
  import('@/pages/game-history-page').then((module) => ({
    default: module.GameHistoryPage,
  })),
)

const TalentPoolPage = lazy(() =>
  import('@/pages/talent-pool-page').then((module) => ({
    default: module.TalentPoolPage,
  })),
)

const JobPostingsPage = lazy(() =>
  import('@/pages/job-postings-page').then((module) => ({
    default: module.JobPostingsPage,
  })),
)

const ParentSummaryPage = lazy(() =>
  import('@/pages/parent-summary-page').then((module) => ({
    default: module.ParentSummaryPage,
  })),
)

const AdminDataMasterPage = lazy(() =>
  import('@/pages/admin-data-master-page').then((module) => ({
    default: module.AdminDataMasterPage,
  })),
)

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center bg-background px-4 text-center text-sm text-muted-foreground">
          Memuat dashboard SyncVoca...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/portal" element={<PortalPage />} />
        <Route path="/dashboard" element={<Navigate to="/portal" replace />} />
        <Route path="/dashboard/:roleId" element={<RoleDashboardPage />} />
        <Route path="/game/logic-quest" element={<LogicQuestPage />} />
        <Route path="/portfolio/student-nadia" element={<StudentPortfolioPage />} />
        <Route path="/teacher-notes/student-nadia" element={<TeacherNotesPage />} />
        <Route
          path="/validation/student-nadia"
          element={<IndustryValidationPage />}
        />
        <Route path="/history/student-nadia" element={<GameHistoryPage />} />
        <Route path="/talent-pool" element={<TalentPoolPage />} />
        <Route path="/jobs" element={<JobPostingsPage />} />
        <Route path="/parent/student-nadia" element={<ParentSummaryPage />} />
        <Route path="/admin/data-master" element={<AdminDataMasterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
