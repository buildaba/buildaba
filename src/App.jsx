import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import DashboardLayout from "./components/DashboardLayout";
import HomePage from "./pages/HomePage";
import TracksPage from "./pages/TracksPage";
import TrackDashboard from "./pages/TrackDashboard";
import TemplatesPage from "./pages/TemplatesPage";
import ToolsPage from "./pages/ToolsPage";
import QuizLandingPage from "./pages/QuizLandingPage";
import NewQuizPage from "./pages/NewQuizPage";
import QuizAILoadingPage from "./pages/QuizAILoadingPage";
import QuizLoadingPage from "./pages/QuizLoadingPage";
import QuizResultsSlides from "./pages/QuizResultsSlides";
import QuizOAuthCallbackPage from "./pages/QuizOAuthCallbackPage";
import PricingPage from "./pages/PricingPage";
import DashboardHome from "./pages/DashboardHome";
import ProfilePage from "./pages/ProfilePage";
import ComplianceSystemPage from "./pages/ComplianceSystemPage";
import AuditDefenseToolkitPage from "./pages/AuditDefenseToolkitPage";
import ToolkitPage from "./pages/ToolkitPage";
import ConversionSignupScreen from "./components/ConversionSignupScreen";
import JoinPage from "./pages/JoinPage";
import FeaturesPage from "./pages/FeaturesPage";
import CEUTrackerPage from "./pages/CEUTrackerPage";
import CommunityPage from "./pages/CommunityPage";
import SettingsPage from "./pages/SettingsPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import BACBEthicsPage from "./pages/BACBEthicsPage";
import AffiliateProgramPage from "./pages/AffiliateProgramPage";
import AboutPage from "./pages/AboutPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import HelpCenterPage from "./pages/HelpCenterPage";
import FrequentlyAskedQuestionsPage from "./pages/FrequentlyAskedQuestionsPage";

function App() {
  return (
    <Routes>
      {/* Auth Pages - No Layout */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SignupPage />} />

      {/* Quiz Flow - No Layout (contained experience) */}
      <Route path="/quiz/start" element={<QuizLandingPage />} />
      <Route path="/quiz" element={<NewQuizPage />} />
      <Route path="/quiz/processing" element={<QuizAILoadingPage />} />
      <Route path="/quiz/loading" element={<QuizLoadingPage />} />
      <Route path="/quiz/signup" element={<ConversionSignupScreen />} />
      <Route path="/quiz/oauth-callback" element={<QuizOAuthCallbackPage />} />
      <Route path="/quiz/results/:resultId" element={<QuizResultsSlides />} />

      {/* Main App with Layout */}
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
        <Route path="toolkit" element={<ToolkitPage />} />
        <Route path="tracks" element={<TracksPage />} />
        <Route path="track/:trackSlug" element={<TrackDashboard />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="join" element={<JoinPage />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-of-service" element={<TermsOfServicePage />} />
        <Route path="bacb-ethics" element={<BACBEthicsPage />} />
        <Route path="affiliate-program" element={<AffiliateProgramPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="help-center" element={<HelpCenterPage />} />
        <Route
          path="frequently-asked-questions"
          element={<FrequentlyAskedQuestionsPage />}
        />
      </Route>
    </Routes>
  );
}

export default App;
