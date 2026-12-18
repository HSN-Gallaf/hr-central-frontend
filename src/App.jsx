import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateDepartment from "./pages/department/CreateDepartment";
import DepartmentList from "./pages/department/DepartmentList";
import UpdateDepartment from "./pages/department/UpdateDepartment";
import PositionList from "./pages/positions/PositionList";
import CreatePosition from "./pages/positions/CreatePosition";
import UpdatePosition from "./pages/positions/UpdatePosition";
import EmployeeList from "./pages/employee/EmployeeList";
import CreateEmployee from "./pages/employee/CreateEmployee";
import EmployeeDetails from "./pages/employee/EmployeeDetails";
import UpdateEmployee from "./pages/employee/UpdateEmployee";
import ResetPassword from "./pages/auth/ResetPassword";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route
          path="/set-password"
          element={
            <ProtectedRoute>
              <ResetPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Employee */}
        <Route
          path="/employees"
          element={
            <ProtectedRoute>
              <EmployeeList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employees/create"
          element={
            <ProtectedRoute>
              <CreateEmployee />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employees/:employeeId"
          element={
            <ProtectedRoute>
              <EmployeeDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employees/:employeeId/edit"
          element={
            <ProtectedRoute>
              <UpdateEmployee />
            </ProtectedRoute>
          }
        />

        {/* Department */}
        <Route
          path="/departments"
          element={
            <ProtectedRoute>
              <DepartmentList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/departments/create"
          element={
            <ProtectedRoute>
              <CreateDepartment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/departments/:departmentId/edit"
          element={
            <ProtectedRoute>
              <UpdateDepartment />
            </ProtectedRoute>
          }
        />

        {/* Position */}

        <Route
          path="/positions"
          element={
            <ProtectedRoute>
              <PositionList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/positions/create"
          element={
            <ProtectedRoute>
              <CreatePosition />
            </ProtectedRoute>
          }
        />
        <Route
          path="/positions/:positionId"
          element={
            <ProtectedRoute>
              <UpdatePosition />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
