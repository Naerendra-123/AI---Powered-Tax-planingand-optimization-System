import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ToastProvider } from './components/ToastProvider';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ImageAnalysisPage from './pages/ImageAnalysisPage';
import VerificationResultsPage from './pages/VerificationResultsPage';
import AnalysisHistoryPage from './pages/AnalysisHistoryPage';
import MethodologyPage from './pages/MethodologyPage';
import SettingsPage from './pages/SettingsPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/analyze" element={<ImageAnalysisPage />} />
          <Route path="/reports" element={<VerificationResultsPage />} />
          <Route path="/reports/:id" element={<VerificationResultsPage />} />
          <Route path="/history" element={<AnalysisHistoryPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </ToastProvider>
    </MotionConfig>
  );
}
