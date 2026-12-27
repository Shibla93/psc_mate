import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { SyllabusPage } from "./pages/SyllabusPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { PwaManager } from "./components/PwaManager";
import { StudentLayout } from "./layouts/StudentLayout";
import { ForgotPasswordPage } from "./pages/auth/ForgotPasswordPage";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { ResetPasswordPage } from "./pages/auth/ResetPasswordPage";
import { AdminPage } from "./pages/AdminPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { BookmarksNotesPage } from "./pages/BookmarksNotesPage";
import { CurrentAffairsPage } from "./pages/CurrentAffairsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { PayPage } from "./pages/PayPage";
import { PlannerPage } from "./pages/PlannerPage";
import { ProfilePage } from "./pages/ProfilePage";
import { RevisionPage } from "./pages/RevisionPage";
import { TestsPage } from "./pages/TestsPage";
import { useAppDispatch } from "./redux/hooks";
import { fetchApiHealth } from "./redux/slices/appSlice";
import { checkAuthSession } from "./redux/slices/authSlice";

function AuthenticatedRoutes() {
  return (
    <StudentLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/syllabus" element={<SyllabusPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/revision" element={<RevisionPage />} />
        <Route path="/tests" element={<TestsPage />} />
        <Route path="/current-affairs" element={<CurrentAffairsPage />} />
        <Route path="/notes" element={<BookmarksNotesPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </StudentLayout>
  );
}

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(checkAuthSession());
    dispatch(fetchApiHealth());
  }, [dispatch]);

  return (
    <>
      <PwaManager />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/pay" element={<PayPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AuthenticatedRoutes />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
