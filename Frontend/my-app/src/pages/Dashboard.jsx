import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest, formatDate } from "../lib/api.js";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadApplications() {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest("/applications");

      setApplications(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  const totalApplications = applications.length;

  const appliedApplications = applications.filter(
    (application) => application.status === "Applied"
  ).length;

  const interviews = applications.filter(
    (application) => application.status === "Interview"
  ).length;

  const offers = applications.filter(
    (application) => application.status === "Offer"
  ).length;

  const recentApplications = applications.slice(0, 5);

  return (
    <section className="page-stack">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">Overview</p>

          <h1>
            Keep every application in one private workspace.
          </h1>

          <p className="section-copy">
            Track your applications and stay updated on every step
            of your job search.
          </p>
        </div>

        <Link
          to="/applications"
          className="primary-button"
        >
          + Add Application
        </Link>
      </div>


      <div className="stat-grid">
        <div className="stat-card">
          <p>Total Applications</p>
          <strong>{totalApplications}</strong>
        </div>

        <div className="stat-card">
          <p>Applied</p>
          <strong>{appliedApplications}</strong>
        </div>

        <div className="stat-card">
          <p>Interviews</p>
          <strong>{interviews}</strong>
        </div>

        <div className="stat-card">
          <p>Offers</p>
          <strong>{offers}</strong>
        </div>
      </div>


      <div className="section-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">
              Recent applications
            </p>

            <h2>Latest activity</h2>
          </div>

          <Link
            to="/applications"
            className="text-link"
          >
            View all →
          </Link>
        </div>


        {error && (
          <p className="form-error">
            {error}
          </p>
        )}


        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
                <th>Applied On</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="4"
                    className="empty-cell"
                  >
                    Loading applications...
                  </td>
                </tr>
              ) : recentApplications.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="empty-cell"
                  >
                    No applications yet. Add your first one to start tracking.
                  </td>
                </tr>
              ) : (
                recentApplications.map((application) => (
                  <tr key={application._id}>
                    <td>
                      {application.company}
                    </td>

                    <td>
                      {application.role}
                    </td>

                    <td>
                      <span className="status-pill">
                        {application.status}
                      </span>
                    </td>

                    <td>
                      {formatDate(application.dateApplied)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;