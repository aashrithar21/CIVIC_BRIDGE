
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, type ReactNode } from 'react'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { useAuth } from './hooks/useAuth'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ExploreIssues from './pages/ExploreIssues'
import IssueDetails from './pages/IssueDetails'
import ReportIssue from './pages/ReportIssue'
import CityMap from './pages/CityMap'
import Transparency from './pages/Transparency'
import CitizenDashboard from './pages/citizen/CitizenDashboard'
import MyComplaints from './pages/citizen/MyComplaints'
import StaffDashboard from './pages/staff/StaffDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'

function ProtectedRoute({
  children,
  roles,
}: {
  children: ReactNode
  roles?: string[]
}) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="p-16 text-center text-slate-600">Loading CivicBridge...</div>
  }

  if (!user) return <Navigate to="/login" replace />

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

function RouteEffects() {
 const { pathname } = useLocation()
 useEffect(() => { window.scrollTo(0, 0); document.title = pathname === "/" ? "CivicBridge — Better streets, stronger communities" : `${pathname.split("/").filter(Boolean)[0].replace(/-/g, " ")} | CivicBridge` }, [pathname])
 return null
}

function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <a className="cb-skip" href="#page-content">Skip to content</a>
      <div className="flex min-h-screen flex-col">
        <Navbar />

        <div id="page-content" tabIndex={-1} className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/explore" element={<ExploreIssues />} />
            <Route path="/issues/:id" element={<IssueDetails />} />
            <Route
              path="/report"
              element={
                <ProtectedRoute roles={['citizen']}>
                  <ReportIssue />
                </ProtectedRoute>
              }
            />
            <Route path="/map" element={<CityMap />} />
            <Route path="/transparency" element={<Transparency />} />

            <Route
              path="/citizen/dashboard"
              element={
                <ProtectedRoute roles={['citizen']}>
                  <CitizenDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/citizen/complaints"
              element={
                <ProtectedRoute roles={['citizen']}>
                  <MyComplaints />
                </ProtectedRoute>
              }
            />
            <Route
              path="/staff/dashboard"
              element={
                <ProtectedRoute roles={['staff']}>
                  <StaffDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute roles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
