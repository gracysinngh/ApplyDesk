import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function AppShell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signOut();
    navigate("/login");
  }

  return (
    <div className="app-shell">

      <aside className="sidebar">

        <div className="sidebar-brand">
          <div className="brand-mark">
            A
          </div>

          <div className="brand-copy">
            <h1>ApplyDesk</h1>
            <p>Your application workspace</p>
          </div>
        </div>


        <nav className="sidebar-nav">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span>▦</span>
            <span>Dashboard</span>
          </NavLink>


          <NavLink
            to="/applications"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span>▣</span>
            <span>Applications</span>
          </NavLink>


          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span>♙</span>
            <span>Profile</span>
          </NavLink>

        </nav>


        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <span>↪</span>
          <span>Log out</span>
        </button>

      </aside>


      <main className="app-content">

        <header className="topbar">

          <div>
            <p className="eyebrow">
              Welcome back
            </p>

            <h2>
              {user?.name || "User"}
            </h2>
          </div>

          <div className="topbar-chip">
            Private workspace
          </div>

        </header>


        <Outlet />

      </main>

    </div>
  );
}

export default AppShell;