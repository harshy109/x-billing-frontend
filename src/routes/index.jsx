import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import PageLayout from "../components/layout/PageLayout/PageLayout";

import Dashboard from "../pages/Dashboard/Dashboard";
import Vendors from "../pages/Vendors/Vendors";
import BillingConfig from "../pages/BillingConfig/BillingConfig";
import BillingJobs from "../pages/BillingJobs/BillingJobs";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/billing-config" element={<BillingConfig />} />
          <Route path="/billing-jobs" element={<BillingJobs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;