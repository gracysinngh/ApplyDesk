import "./App.css";

import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import AppShell from "./components/AppShell";

import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import ApplicationDetails from "./pages/ApplicationDetails";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={
          <Navigate
            to="/signup"
            replace
          />
        }
      />


      <Route
        path="/login"
        element={<Login />}
      />


      <Route
        path="/signup"
        element={<Signup />}
      />


      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        <Route
          path="/applications"
          element={<Applications />}
        />


        <Route
          path="/applications/:id"
          element={<ApplicationDetails />}
        />


        <Route
          path="/profile"
          element={<Profile />}
        />

      </Route>


      <Route
        path="*"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />

    </Routes>
  );
}

export default App;