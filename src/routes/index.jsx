import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import PageLayout from "../components/layout/PageLayout/PageLayout";
// import AuditDetail from "../pages/Audit/AuditDetail";

// Lazy-loaded pages (code splitting — each page becomes its own chunk)
const Dashboard = lazy(() => import("../pages/Dashboard/Dashboard"));
const Vendors = lazy(() => import("../pages/Vendors"));
const VendorOnboarding = lazy(
  () => import("../pages/Vendors/VendorOnboarding"),
);
const VendorDetails = lazy(() => import("../pages/Vendors/VendorDetails"));
const BillingConfig = lazy(
  () => import("../pages/BillingConfig/BillingConfig"),
);
const BillingConfigForm = lazy(
  () => import("../pages/BillingConfig/BillingConfigForm"),
);
const Audit = lazy(() => import("../pages/Audit/Audit"));
const AuditDetail = lazy(()=>import("../pages/Audit/AuditDetail"));

// Currently unused but kept for future use (lazy-loaded so they don't bloat the initial bundle)
// const BillingPage = lazy(() => import("../pages/Billing"));
// const BillingForm = lazy(() => import("../pages/Billing/BillingForm"));
// const BillingJobs = lazy(() => import("../pages/BillingJobs/BillingJobs"));
// const VendorPage = lazy(() => import("../pages/VendorDetails/VendorPage"));

function PageLoading() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "60vh",
      }}
    >
      <p>Loading...</p>
    </div>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<PageLoading />}>
                <Dashboard />
              </Suspense>
            }
          />

          {/* Vendors */}
          <Route
            path="/vendors"
            element={
              <Suspense fallback={<PageLoading />}>
                <Vendors />
              </Suspense>
            }
          />
          <Route
            path="/vendors/new"
            element={
              <Suspense fallback={<PageLoading />}>
                <VendorOnboarding />
              </Suspense>
            }
          />
          <Route
            path="/vendors/:id"
            element={
              <Suspense fallback={<PageLoading />}>
                <VendorDetails />
              </Suspense>
            }
          />
          <Route
            path="/vendors/:id/edit"
            element={
              <Suspense fallback={<PageLoading />}>
                <VendorOnboarding />
              </Suspense>
            }
          />

          {/* Billing Configuration */}
          <Route
            path="/billing-config"
            element={
              <Suspense fallback={<PageLoading />}>
                <BillingConfig />
              </Suspense>
            }
          />
          <Route
            path="/billing-config/new"
            element={
              <Suspense fallback={<PageLoading />}>
                <BillingConfigForm />
              </Suspense>
            }
          />
          <Route
            path="/vendors/:id/billing/new"
            element={
              <Suspense fallback={<PageLoading />}>
                <BillingConfigForm />
              </Suspense>
            }
          />
          <Route
            path="/vendors/:id/billing/:billingConfigId/edit"
            element={
              <Suspense fallback={<PageLoading />}>
                <BillingConfigForm />
              </Suspense>
            }
          />

          {/* Audit */}
          <Route
            path="/audit"
            element={
              <Suspense fallback={<PageLoading />}>
                <Audit />
              </Suspense>
            }
          />
          <Route
            path="/audit/:id"
            element={
              <Suspense fallback={<PageLoading />}>
                <AuditDetail />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
