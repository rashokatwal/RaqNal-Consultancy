// App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";
import { AnimationProvider } from "./contexts/AnimationContext";
import { NavigationProvider } from "./contexts/NavigationContext";

import Navbar from "./comoponents/Navbar";
import Footer from "./comoponents/Footer";
import Sidebar from "./comoponents/common/Sidebar";
import ScrollToTop from "./comoponents/ScrollToTop";

// User Pages
import Home from "./pages/user/Home";
import Colleges from "./pages/user/Colleges";
import Services from "./pages/user/Services";
import Contact from "./pages/user/Contact";
import CollegeDetails from "./pages/user/CollegeDetails";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";

// Auth
import Login from "./pages/auth/Login";

import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import TopBar from "./comoponents/common/TopBar";
import AdminAgents from "./pages/admin/AdminAgents";
import AdminAllApplications from "./pages/admin/AdminAllApplications";
import AdminAssignedApplications from "./pages/admin/AdminAssignedApplications";
import ProfilePage from "./pages/common/ProfilePage";
import AgentDashboard from "./pages/agent/AgentDashboard";
import AgentApplications from "./pages/agent/AgentApplications";
import AgentTasks from "./pages/agent/AgentTasks";
import ApplicantForm from "./pages/user/ApplicantForm";
import ApplyButton from "./comoponents/ApplyButton";
import { AuthContextProvider } from "./contexts/AuthContext";
import { Toaster } from "react-hot-toast";
import { useAuthContext } from "./hooks/useAuthContext";
import ProtectedRoute from "./comoponents/ProtectedRoute";
import PublicRoute from "./comoponents/PublicRoute";
import ThankYou from "./pages/user/ThankYou";
import ApplicationReview from "./pages/common/ApplicationReview";
import AdminTasks from "./pages/admin/AdminTasks";
import AdminInbox from "./pages/admin/AdminInbox";
import { useState } from "react";
library.add(fab, fas, far);

// Layouts
const UserLayout = () => (
  <>
    <Navbar />
    <ScrollToTop />
    <Outlet />
    <ApplyButton />
    <Footer />
  </>
);

const AdminLayout = ({isSidebarOpen, setIsSidebarOpen}) => (
  <div className="flex h-screen overflow-hidden bg-[#f2f5f7]">
    <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
    <div className="relative flex flex-col w-full max-h-screen min-h-screen py-5 overflow-y-scroll px-7">
      <ScrollToTop />
      <TopBar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <Outlet />
    </div>
  </div>
);

const AgentLayout = () => (
  <div className="flex h-screen overflow-hidden bg-[#f2f5f7]">
    <Sidebar />
    <div className="relative flex flex-col w-full max-h-screen min-h-screen py-5 overflow-y-scroll px-7">
      <ScrollToTop />
      <TopBar />
      <Outlet />
    </div>
  </div>
)

const MainLayout = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <AnimationProvider>
      <NavigationProvider>
        <Toaster 
          position="bottom-right" 
          reverseOrder={false}
          toastOptions={{
            duration: 5000,
            success: {
              style: { background: '#F0FDF4', color: '#00A63E', boxShadow: 'none', border: '1px solid #00A63E', padding: '16px' },
              iconTheme: { primary: '#00A63E', secondary: 'white' }
            },
            error: { 
              style: { background: '#FEF2F2', color: '#E7000B', boxShadow: 'none', border: '1px solid #E7000B', padding: '16px' },
              iconTheme: { primary: '#E7000B', secondary: 'white' }
            }
          }}
        />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Public/User Layout */}
            {/* <Route element={<UserLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/colleges" element={<Colleges />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/college/:name" element={<CollegeDetails />} />
            </Route> */}

            <Route path="/" element={<UserLayout />}>
              <Route index element={<Home />} />
              <Route path="colleges" element={<Colleges />} />
              <Route path="services" element={<Services />} />
              <Route path="contact" element={<Contact />} />
              <Route path="college/:name" element={<CollegeDetails />} />
              {/* <Route path="apply" element={<ApplicantForm />} /> */}
            </Route>

            {/* Admin Layout */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<AdminLayout isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="applications/all" element={<AdminAllApplications />} />
                <Route path="applications/assigned" element={<AdminAssignedApplications />} />
                <Route path="agents" element={<AdminAgents />} />
                <Route path="tasks" element={<AdminTasks />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="application/:id" element={<ApplicationReview />} />
                <Route path="inbox" element={<AdminInbox />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" />} />
              </Route>
            </Route>

            {/* Agent Layout */}
            <Route element={<ProtectedRoute allowedRoles={["agent"]} />}>
              <Route path="/agent" element={<AgentLayout />}>
                <Route path="dashboard" element={<AgentDashboard />} />
                <Route path="applications" element={<AgentApplications />} />
                <Route path="tasks" element={<AgentTasks />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="application/:id" element={<ApplicationReview />} />
                <Route path="*" element={<Navigate to="/agent/dashboard" />} />
              </Route>
            </Route>

            <Route element={<PublicRoute />}>
              <Route path="/login" element={<Login />} />
            </Route>

            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/apply" element={<ApplicantForm />} />

            {/* Catch-all route */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </AnimatePresence>
      </NavigationProvider>
    </AnimationProvider>
  )
}

function App() {
  // const location = useLocation();

  return (
    <Router>
      <AuthContextProvider>
        <MainLayout />
      </AuthContextProvider>
    </Router>
  );
}

export default App;