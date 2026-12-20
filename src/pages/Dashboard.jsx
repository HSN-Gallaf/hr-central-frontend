import { useEffect, useState } from "react";
import { Link } from "react-router";
import { PieChart } from "@mui/x-charts/PieChart";
import { useAuth } from "../context/AuthContext";
import {
  getEmployeeStatistics,
  getRequestStatistics,
  getReviewStatistics,
} from "../services/dashboardService";
import "./dashboard.css";

function Dashboard() {
  const { user } = useAuth();

  const [employeeStats, setEmployeeStats] = useState({
    totalEmployees: 0,
    totalcurrentEmployees: 0,
  });

  const [requestStats, setRequestStats] = useState({
    pendingRequests: 0,
    approvedRequests: 0,
    rejectedRequests: 0,
  });

  const [reviewStats, setReviewStats] = useState({
    lowReviews: 0,
    highReviews: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setError("");
      setLoading(true);

      const employees = await getEmployeeStatistics();
      const requests = await getRequestStatistics();
      const reviews = await getReviewStatistics();

      setEmployeeStats({
        totalEmployees: employees?.totalEmployees ?? 0,
        totalcurrentEmployees: employees?.totalcurrentEmployees ?? 0,
      });

      setRequestStats({
        pendingRequests: requests?.pendingRequests ?? 0,
        approvedRequests: requests?.approvedRequests ?? 0,
        rejectedRequests: requests?.rejectedRequests ?? 0,
      });

      setReviewStats({
        lowReviews: reviews?.lowReviews ?? 0,
        highReviews: reviews?.highReviews ?? 0,
      });
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalRequests =
    requestStats.pendingRequests +
    requestStats.approvedRequests +
    requestStats.rejectedRequests;

  return (
    <div className="container page">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.username}</h1>
          <p>Workforce headcount, review ratings, and request statuses.</p>
        </div>

        <button
          type="button"
          className="dashboard-refresh-btn"
          onClick={loadData}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && <p className="dashboard-error">{error}</p>}

      <div className="dashboard-kpi-grid">
        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">Total Employees</span>
          <strong className="dashboard-stat-value">
            {loading ? "—" : employeeStats.totalEmployees}
          </strong>
        </div>

        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">Active Employees</span>
          <strong className="dashboard-stat-value">
            {loading ? "—" : employeeStats.totalcurrentEmployees}
          </strong>
        </div>

        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">High Reviews (&gt; 3)</span>
          <strong className="dashboard-stat-value">
            {loading ? "—" : reviewStats.highReviews}
          </strong>
        </div>

        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">Low Reviews (&lt; 3)</span>
          <strong className="dashboard-stat-value">
            {loading ? "—" : reviewStats.lowReviews}
          </strong>
        </div>
      </div>

      <section className="dashboard-chart-card">
        <div className="dashboard-card-header">
          <div>
            <h2>Requests Overview</h2>
            <p>{totalRequests} total requests</p>
          </div>
          <Link to="/requests" className="dashboard-link">
            View List
          </Link>
        </div>

        <div className="dashboard-chart-layout">
          <div className="dashboard-chart">
            <PieChart
              series={[
                {
                  data: [
                    {
                      id: 0,
                      value: requestStats.pendingRequests,
                      label: "Pending",
                      color: "#ffc107",
                    },
                    {
                      id: 1,
                      value: requestStats.approvedRequests,
                      label: "Approved",
                      color: "#198754",
                    },
                    {
                      id: 2,
                      value: requestStats.rejectedRequests,
                      label: "Rejected",
                      color: "#dc3545",
                    },
                  ],
                },
              ]}
              width={300}
              height={250}
            />
          </div>

          <div className="dashboard-request-summary">
            <div className="dashboard-summary-row">
              <span>Pending</span>
              <strong>{loading ? "—" : requestStats.pendingRequests}</strong>
            </div>
            <div className="dashboard-summary-row">
              <span>Approved</span>
              <strong>{loading ? "—" : requestStats.approvedRequests}</strong>
            </div>
            <div className="dashboard-summary-row">
              <span>Rejected</span>
              <strong>{loading ? "—" : requestStats.rejectedRequests}</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
