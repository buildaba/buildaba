import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import TracksPage from './pages/TracksPage'
import TrackDashboard from './pages/TrackDashboard'
import TemplatesPage from './pages/TemplatesPage'
import ToolsPage from './pages/ToolsPage'
import QuizPage from './pages/QuizPage'
import PricingPage from './pages/PricingPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="tracks" element={<TracksPage />} />
        <Route path="tracks/:trackSlug" element={<TrackDashboard />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="pricing" element={<PricingPage />} />
      </Route>
    </Routes>
  )
}

export default App
