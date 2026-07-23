import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import PageLayout from "../components/layout/PageLayout/PageLayout";

import Dashboard from "../pages/Dashboard/Dashboard";
import Vendors from "../pages/Vendors";
import BillingConfig from "../pages/BillingConfig/BillingConfig";
import BillingJobs from "../pages/BillingJobs/BillingJobs";
import VendorOnboarding from "../pages/Vendors/VendorOnboarding";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route
        path="/vendors/new"
        element={<VendorOnboarding />}
      />
          <Route path="/billing-config" element={<BillingConfig />} />
          <Route path="/billing-jobs" element={<BillingJobs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;