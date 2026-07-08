import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiEdit2,
  FiEye,
  FiPlus,
  FiTrash2
} from "react-icons/fi";

import { apiRequest, formatDate } from "../lib/api.js";
import ApplicationModal from "../components/ApplicationModal.jsx";


const statusOptions = [
  "All",
  "Saved",
  "Applied",
  "Interview",
  "Offer",
  "Rejected"
];


function Applications() {

  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("newest");

  const [modalOpen, setModalOpen] = useState(false);

  const [editingApplication, setEditingApplication] =
    useState(null);

  const [saving, setSaving] = useState(false);


  async function loadApplications() {

    try {

      setLoading(true);

      const query = new URLSearchParams();

      if (search.trim()) {
        query.set("search", search.trim());
      }

      if (status !== "All") {
        query.set("status", status);
      }

      query.set("sort", sort);


      const data = await apiRequest(
        `/applications?${query.toString()}`
      );

      setApplications(data);

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  }


  useEffect(() => {

    loadApplications();

  }, [search, status, sort]);


  async function handleSubmit(formData) {

    try {

      setSaving(true);
      setError("");


      if (editingApplication) {

        await apiRequest(
          `/applications/${editingApplication._id}`,
          {
            method: "PUT",
            body: formData
          }
        );

      } else {

        await apiRequest("/applications", {
          method: "POST",
          body: formData
        });

      }


      setModalOpen(false);
      setEditingApplication(null);

      loadApplications();

    } catch (error) {

      setError(error.message);

    } finally {

      setSaving(false);

    }

  }


  async function handleDelete(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) {
      return;
    }


    try {

      await apiRequest(`/applications/${id}`, {
        method: "DELETE"
      });

      loadApplications();

    } catch (error) {

      setError(error.message);

    }

  }


  async function handleStatusChange(id, newStatus) {

    try {

      await apiRequest(
        `/applications/${id}/status`,
        {
          method: "PATCH",

          body: {
            status: newStatus
          }
        }
      );

      loadApplications();

    } catch (error) {

      setError(error.message);

    }

  }


  function openAddModal() {

    setEditingApplication(null);
    setModalOpen(true);

  }


  function openEditModal(application) {

    setEditingApplication(application);
    setModalOpen(true);

  }


  return (

    <section className="page-stack">


      <div className="applications-heading">

        <div>

          <p className="eyebrow">
            My Applications
          </p>

          <h1>
            Track your applications
          </h1>

          <p className="page-description">
            Add jobs, update their status and keep your
            application list organised.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={openAddModal}
        >
          <FiPlus />
          Add Application
        </button>

      </div>


      <div className="application-controls">

        <input
          type="text"
          className="search-input"
          placeholder="Search company or role"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />


        <div className="filter-buttons">

          {statusOptions.map((option) => (

            <button
              key={option}
              className={
                status === option
                  ? "filter-button active-filter"
                  : "filter-button"
              }
              onClick={() => setStatus(option)}
            >
              {option}
            </button>

          ))}

        </div>


        <select
          className="sort-select"
          value={sort}
          onChange={(event) =>
            setSort(event.target.value)
          }
        >
          <option value="newest">
            Newest First
          </option>

          <option value="oldest">
            Oldest First
          </option>
        </select>

      </div>


      {error && (

        <p className="form-error">
          {error}
        </p>

      )}


      <div className="applications-list">

        <div className="table-wrap">

          <table className="applications-table">

            <thead>

              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>


            <tbody>

              {applications.length > 0 ? (

                applications.map((application) => (

                  <tr key={application._id}>

                    <td className="company-name">
                      {application.company}
                    </td>


                    <td>
                      {application.role}
                    </td>


                    <td>
                      {formatDate(
                        application.dateApplied
                      )}
                    </td>


                    <td>

                      <select
                        className="status-select"
                        value={application.status}
                        onChange={(event) =>
                          handleStatusChange(
                            application._id,
                            event.target.value
                          )
                        }
                      >
                        <option>Saved</option>
                        <option>Applied</option>
                        <option>Interview</option>
                        <option>Offer</option>
                        <option>Rejected</option>
                      </select>

                    </td>


                    <td>

                      <div className="action-buttons">

                        <Link
                          to={`/applications/${application._id}`}
                          className="action-button"
                          title="View"
                        >
                          <FiEye />
                        </Link>


                        <button
                          className="action-button"
                          title="Edit"
                          onClick={() =>
                            openEditModal(application)
                          }
                        >
                          <FiEdit2 />
                        </button>


                        <button
                          className="action-button delete-button"
                          title="Delete"
                          onClick={() =>
                            handleDelete(application._id)
                          }
                        >
                          <FiTrash2 />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="empty-message"
                  >

                    {loading
                      ? "Loading applications..."
                      : "No applications found."}

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>


      <ApplicationModal
        isOpen={modalOpen}

        onClose={() => {
          setModalOpen(false);
          setEditingApplication(null);
        }}

        onSubmit={handleSubmit}

        initialValue={editingApplication}

        saving={saving}
      />

    </section>

  );

}


export default Applications;