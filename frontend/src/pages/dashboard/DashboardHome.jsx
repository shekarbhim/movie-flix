import "./Dashboard.css";
import Navbar from "../../components/navbar/Navbar";
import SidePanel from "../../components/sidePanel/SidePanel";
import Footer from "../../components/footer/Footer";
import { Outlet } from "react-router-dom";

const DashboardHome = () => {
  return (
    <div className="dashboard-layout d-flex flex-column vh-100">
      <Navbar />
      <div className="content-area d-flex flex-grow-1">
        <SidePanel />
        <main className="main-content flex-grow-1 bg-white">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardHome;
