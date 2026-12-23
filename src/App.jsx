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
import RequestList from "./pages/request/RequestList";
import CreateRequest from "./pages/request/CreateRequest";
import MyRequests from "./pages/request/MyRequests";
import UpdateRequest from "./pages/request/UpdateRequest";
import ReviewRequest from "./pages/request/ReviewRequest";
import PreformanceReviewList from "./pages/preformanceReview/PreformanceReviewList";
import CreatePreformanceReview from "./pages/preformanceReview/CreatePreformanceReview";
import ShowMyPreformanceReview from "./pages/preformanceReview/ShowMyPreformanceReview";
import PreformanceReviewDetails from "./pages/preformanceReview/PreformanceReviewDetails";
import UpdatePreformanceReview from "./pages/preformanceReview/UpdatePreformanceReview";
import "./App.css";
import VacancyList from "./pages/jobVacancy/VacancyList";
import CreateVacancy from "./pages/jobVacancy/CreateVacancy";
import VacancyDetails from "./pages/jobVacancy/VacancyDetails";
import UpdateVacancy from "./pages/jobVacancy/UpdateVacancy";
import InterviewList from "./pages/interview/InterviewList";
import CreateInterview from "./pages/interview/CreateInterview";
import InterviewDetails from "./pages/interview/InterviewDetails";
import UpdateInterview from "./pages/interview/UpdateInterview";
import CreateCandidate from "./pages/candidate/CreateCandidate";
import MyApplications from "./pages/candidate/MyApplications";
import CandidateDetails from "./pages/candidate/CandidateDetails";
import UpdateCandidate from "./pages/candidate/UpdateCandidate";
import MyInterviews from "./pages/interview/MyInterviews";
function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/set-password" element={<ResetPassword />} />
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

          {/* Request */}
          <Route
            path="/requests"
            element={
              <ProtectedRoute>
                <RequestList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests/create"
            element={
              <ProtectedRoute>
                <CreateRequest />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests/my-requests"
            element={
              <ProtectedRoute>
                <MyRequests />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests/:requestId/edit"
            element={
              <ProtectedRoute>
                <UpdateRequest />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests/:requestId/review"
            element={
              <ProtectedRoute>
                <ReviewRequest />
              </ProtectedRoute>
            }
          />

          {/* Preformance Review */}
          <Route
            path="/preformance-reviews"
            element={
              <ProtectedRoute>
                <PreformanceReviewList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/preformance-reviews/create"
            element={
              <ProtectedRoute>
                <CreatePreformanceReview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/preformance-reviews/my-reviews"
            element={
              <ProtectedRoute>
                <ShowMyPreformanceReview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/preformance-reviews/:reviewId"
            element={
              <ProtectedRoute>
                <PreformanceReviewDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/preformance-reviews/:reviewId/edit"
            element={
              <ProtectedRoute>
                <UpdatePreformanceReview />
              </ProtectedRoute>
            }
          />

          {/* Job Vacancies */}
          <Route
            path="/job-vacancies"
            element={
              <ProtectedRoute>
                <VacancyList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/job-vacancies/create"
            element={
              <ProtectedRoute>
                <CreateVacancy />
              </ProtectedRoute>
            }
          />
          <Route
            path="/job-vacancies/:vacancyId"
            element={
              <ProtectedRoute>
                <VacancyDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/job-vacancies/:vacancyId/edit"
            element={
              <ProtectedRoute>
                <UpdateVacancy />
              </ProtectedRoute>
            }
          />

          {/* Interviews */}
          <Route
            path="/interviews"
            element={
              <ProtectedRoute>
                <InterviewList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interviews/my-interviews"
            element={
              <ProtectedRoute>
                <MyInterviews />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interviews/:vacancyId/create"
            element={
              <ProtectedRoute>
                <CreateInterview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interviews/:interviewId"
            element={
              <ProtectedRoute>
                <InterviewDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interviews/:interviewId/edit"
            element={
              <ProtectedRoute>
                <UpdateInterview />
              </ProtectedRoute>
            }
          />

          {/* Candidates */}
          <Route
            path="/candidates/create"
            element={
              <ProtectedRoute>
                <CreateCandidate />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidates/my-applications"
            element={
              <ProtectedRoute>
                <MyApplications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidates/:candidateId"
            element={
              <ProtectedRoute>
                <CandidateDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidates/:candidateId/edit"
            element={
              <ProtectedRoute>
                <UpdateCandidate />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
