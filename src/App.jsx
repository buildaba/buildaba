import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardLayout from './components/DashboardLayout'
import HomePage from './pages/HomePage'
import TracksPage from './pages/TracksPage'
import TrackDashboard from './pages/TrackDashboard'
import TemplatesPage from './pages/TemplatesPage'
import ToolsPage from './pages/ToolsPage'
import NewQuizPage from './pages/NewQuizPage'
import QuizLoadingPage from './pages/QuizLoadingPage'
import QuizResults from './pages/QuizResults'
import PricingPage from './pages/PricingPage'
import ProfileOnboarding from './pages/ProfileOnboarding'
import DashboardHome from './pages/DashboardHome'
import ProfilePage from './pages/ProfilePage'
import ComplianceSystemPage from './pages/ComplianceSystemPage'
import AuditDefenseToolkitPage from './pages/AuditDefenseToolkitPage'
import ConversionSignupScreen from './components/ConversionSignupScreen'
import JoinPage from './pages/JoinPage'
import FeaturesPage from './pages/FeaturesPage'
import CEUTrackerPage from './pages/CEUTrackerPage'

function App() {
  return (
    <Routes>
      <Route path="/profile/onboarding" element={<ProfileOnboarding />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        {/* Nested Dashboard Routes */}
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        <Route path="compliance-system" element={<ComplianceSystemPage />} />
        <Route path="audit-defense" element={<AuditDefenseToolkitPage />} />
        <Route path="ceu-tracker" element={<CEUTrackerPage />} />
        <Route path="tracks" element={<TracksPage />} />
        <Route path="track/:trackSlug" element={<TrackDashboard />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="quiz" element={<NewQuizPage />} />
        <Route path="quiz/loading" element={<QuizLoadingPage />} />
        <Route path="quiz/signup" element={<ConversionSignupScreen />} />
        <Route path="quiz/results" element={<QuizResults />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="join" element={<JoinPage />} />
        <Route path="features" element={<FeaturesPage />} />
      </Route>
    </Routes>
  )
}

export default App
