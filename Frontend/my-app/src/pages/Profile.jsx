import { useEffect, useState } from "react";

import { apiRequest, formatDate } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Profile() {
  const { user, updateUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);


  async function loadProfile() {
    try {
      const data = await apiRequest("/profile");

      setProfile(data);
      setName(data.name);
    } catch (error) {
      setError(error.message);
    }
  }


  useEffect(() => {
    loadProfile();
  }, []);


  async function handleUpdate(event) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const data = await apiRequest("/profile", {
        method: "PUT",

        body: {
          name: name.trim(),
        },
      });

      setProfile(data);
      updateUser(data);

      setMessage("Profile updated successfully.");
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }


  return (
    <section className="page-stack">

      <div className="profile-heading">
        <p className="eyebrow">
          Profile
        </p>

        <h1>Your account</h1>

        <p>
          View your account details and update your name.
        </p>
      </div>


      <div className="profile-card">

        <h2>Account details</h2>

        <div className="profile-details">

          <div className="profile-item">
            <span>Name</span>

            <strong>
              {profile?.name || user?.name || "-"}
            </strong>
          </div>


          <div className="profile-item">
            <span>Email</span>

            <strong>
              {profile?.email || user?.email || "-"}
            </strong>
          </div>


          <div className="profile-item">
            <span>Member since</span>

            <strong>
              {profile?.createdAt
                ? formatDate(profile.createdAt)
                : "-"}
            </strong>
          </div>


          <div className="profile-item">
            <span>Applications tracked</span>

            <strong>
              {profile?.applicationCount || 0}
            </strong>
          </div>

        </div>


        <div className="profile-divider"></div>


        <form
          className="profile-form"
          onSubmit={handleUpdate}
        >

          <h2>Edit profile</h2>

          <label>
            Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
          />


          {error && (
            <p className="form-error">
              {error}
            </p>
          )}


          {message && (
            <p className="success-message">
              {message}
            </p>
          )}


          <button
            type="submit"
            className="primary-button"
            disabled={saving}
          >
            {saving
              ? "Updating..."
              : "Update Profile"}
          </button>

        </form>

      </div>

    </section>
  );
}

export default Profile;