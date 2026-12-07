import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AuthPage from "@/pages/AuthPage";

// Context Providers
import { ClassProvider } from "@/context/ClassContext";
import { TemplateProvider } from "@/context/TemplateContext";

// Layout
import MainLayout from "@/layouts/MainLayout";

// Pages
import Dashboard from "@/pages/Dashboard";
import Classes from "@/pages/Classes";
import ClassDetails from "@/pages/ClassDetails";
import Materials from "@/pages/Materials";
import Assessments from "@/pages/Assessments";
import AssessmentChecking from "@/pages/AssessmentChecking";
import Attendance from "@/pages/Attendance";
import Gradebook from "@/pages/Gradebook";
import AIAssistant from "@/pages/AIAssistant";
import Templates from "@/pages/Templates";
import Analytics from "@/pages/Analytics";
import Settings from "@/pages/Settings";

export default function App() {
  return (
    <BrowserRouter basename="/auraofficial">
      <AuthProvider>
        <ClassProvider>
          <TemplateProvider>
            <TooltipProvider>
              <Routes>
                <Route path="/login" element={<AuthPage />} />

                <Route element={<ProtectedRoute />}>
                  <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="classes" element={<Classes />} />
                    <Route path="classes/:id" element={<ClassDetails />} />
                    <Route path="materials" element={<Materials />} />
                    <Route path="assessments" element={<Assessments />} />
                    <Route path="checking" element={<AssessmentChecking />} />
                    <Route path="attendance" element={<Attendance />} />
                    <Route path="gradebook" element={<Gradebook />} />
                    <Route path="ai-assistant" element={<AIAssistant />} />
                    <Route path="templates" element={<Templates />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Route>
                </Route>
              </Routes>
            </TooltipProvider>
          </TemplateProvider>
        </ClassProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
