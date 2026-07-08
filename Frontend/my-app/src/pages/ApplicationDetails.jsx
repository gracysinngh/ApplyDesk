import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { FiArrowLeft, FiExternalLink } from "react-icons/fi"
import { apiRequest, formatDate } from "../lib/api.js"

export default function ApplicationDetails() {
  const { id } = useParams()
  const [application, setApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadApplication = async () => {
      try {
        setLoading(true)
        const data = await apiRequest(`/applications/${id}`)
        setApplication(data)
      } catch (requestError) {
        setError(requestError.message || "Unable to load application")
      } finally {
        setLoading(false)
      }
    }

    loadApplication()
  }, [id])

  if (loading) return <p className="loading-state">Loading application details...</p>
  if (error) return <p className="formError">{error}</p>
  if (!application) return <p className="loading-state">Application not found.</p>

  return (
    <section className="page-stack">
      <Link to="/app/applications" className="text-link back-link"><FiArrowLeft /> Back to applications</Link>

      <article className="section-card details-card">
        <div className="details-header">
          <div>
            <p className="eyebrow">Application details</p>
            <h1>{application.role}</h1>
            <p className="section-copy">{application.company}</p>
          </div>
          <span className={`status-pill status-${application.status.toLowerCase()}`}>{application.status}</span>
        </div>

        <div className="detail-grid">
          <div><span>Job Type</span><strong>{application.jobType}</strong></div>
          <div><span>Location</span><strong>{application.location || "—"}</strong></div>
          <div><span>Applied On</span><strong>{formatDate(application.dateApplied)}</strong></div>
          <div><span>Deadline</span><strong>{formatDate(application.deadline)}</strong></div>
        </div>

        <div className="detail-section">
          <span>Application Link</span>
          {application.applicationLink ? <a href={application.applicationLink} target="_blank" rel="noreferrer" className="external-link">View posting <FiExternalLink /></a> : <strong>Not added</strong>}
        </div>

        <div className="detail-section notes-box">
          <span>Notes</span>
          <p>{application.notes || "No notes added yet."}</p>
        </div>
      </article>
    </section>
  )
}