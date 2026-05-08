import { Routes, Route, Navigate, Outlet  } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import EmployeeListPage from "./pages/EmployeeListPage";
import EmployeeCreatePage from "./pages/EmployeeCreatePage";
import EmployeeEditPage from "./pages/EmployeeEditPage";
import EmployeeDetailPage from "./pages/EmployeeDetailPage";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
      <Routes>
        {/* 初期アクセス */}
        <Route path="/" element={<Navigate to="/login" />} />
        {/* ログイン画面 */}
        <Route path="/login" element={<LoginPage />} />
        {/* 認証必須エリア */}
        <Route
          element={
            <PrivateRoute>
              <Outlet />
            </PrivateRoute>
          }
        >
        <Route path="/employees" element={<EmployeeListPage />} />
        <Route path="/employees/new" element={<EmployeeCreatePage />} />
        <Route path="/employees/:id" element={<EmployeeDetailPage />} />
        <Route path="/employees/:id/edit" element={<EmployeeEditPage />} />
        </Route>

      </Routes>
  );
}

export default App;