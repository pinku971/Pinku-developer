import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { AuthProvider } from './contexts/AuthContext'
import { ContentProvider } from './contexts/ContentContext'
import { useSeo } from './hooks/useSeo'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Analytics from './components/Analytics'

import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'

import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminOverview from './pages/admin/AdminOverview'
import AdminProjects from './pages/admin/AdminProjects'
import AdminSkills from './pages/admin/AdminSkills'
import AdminProfile from './pages/admin/AdminProfile'
import AdminResume from './pages/admin/AdminResume'
import AdminInbox from './pages/admin/AdminInbox'
import ProtectedRoute from './pages/admin/ProtectedRoute'

/** Shell for public pages: navbar + routed content + footer. */
function PublicLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

/** Shell for admin pages: no public navbar/footer. */
function AdminLayout() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />
      <Route
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="skills" element={<AdminSkills />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="resume" element={<AdminResume />} />
        <Route path="inbox" element={<AdminInbox />} />
      </Route>
    </Routes>
  )
}

function AppRoutes() {
  // Route-level SEO fallback for pages that don't set their own title.
  useSeo({ title: 'Pinku Developer | Full-Stack Developer & UI Designer' })

  return (
    <Routes>
      <Route path="/admin/*" element={<AdminLayout />} />
      <Route path="/*" element={<PublicLayout />} />
    </Routes>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <ContentProvider>
            <Analytics />
            <ScrollToTop />
            <AppRoutes />
          </ContentProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
