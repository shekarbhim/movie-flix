import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import Dashboard from "./pages/dashboard/Dashboard";
import Login from "./pages/login/Login";

import DashboardHome from "./pages/dashboard/DashboardHome";
import Movies from "./pages/dashboard/Movies";
import WebSeries from "./pages/dashboard/WebSeries";
import Activity from "./pages/dashboard/Activity";
import Settings from "./pages/dashboard/Settings";
import Register from "./pages/registration/Register";
import Subscription from "./components/subscription/subscription";
import Profile from "./pages/profile/Profile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<DashboardHome />}>
        {/* Default route inside dashboard */}
        <Route index element={<Dashboard />} />
        {/* Nested dashboard routes */}
        <Route path="movies" element={<Movies />} />
        <Route path="web-series" element={<WebSeries />} />
        <Route path="activity" element={<Activity />} />
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Profile />} />
        <Route path="/dashboard/subscription" element={<Subscription />} />
      </Route>
    </Routes>
  );
}

export default App;
