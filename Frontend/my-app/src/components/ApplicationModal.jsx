import { useEffect, useState } from "react";

const emptyForm = {
  company: "",
  role: "",
  jobType: "Internship",
  status: "Saved",
  jobLink: "",
  location: "",
  dateApplied: "",
  deadline: "",
  notes: "",
};

function ApplicationModal({
  isOpen,
  onClose,
  onSubmit,
  initialValue,
  saving,
}) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (initialValue) {
      setFormData({
        company: initialValue.company || "",
        role: initialValue.role || "",
        jobType: initialValue.jobType || "Internship",
        status: initialValue.status || "Saved",
        jobLink: initialValue.jobLink || "",
        location: initialValue.location || "",
        dateApplied: initialValue.dateApplied
          ? initialValue.dateApplied.slice(0, 10)
          : "",
        deadline: initialValue.deadline
          ? initialValue.deadline.slice(0, 10)
          : "",
        notes: initialValue.notes || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [initialValue, isOpen]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(formData);
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="application-modal">
        <div className="modal-header">
          <div>
            <p className="eyebrow">Application</p>

            <h2>
              {initialValue
                ? "Edit application"
                : "Add application"}
            </h2>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Company Name *</label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Microsoft"
                required
              />
            </div>

            <div className="form-group">
              <label>Role / Position *</label>

              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. Software Intern"
                required
              />
            </div>

            <div className="form-group">
              <label>Job Type</label>

              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option>Internship</option>
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Saved</option>
                <option>Applied</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="form-group">
              <label>Application Link</label>

              <input
                type="url"
                name="jobLink"
                value={formData.jobLink}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>

            <div className="form-group">
              <label>Location</label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Remote, Delhi, Bengaluru..."
              />
            </div>

            <div className="form-group">
              <label>Date Applied</label>

              <input
                type="date"
                name="dateApplied"
                value={formData.dateApplied}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Deadline</label>

              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label>Notes</label>

              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Interview preparation, follow-up notes, reminders..."
                rows="4"
              />
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : initialValue
                ? "Save Changes"
                : "Create Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationModal;