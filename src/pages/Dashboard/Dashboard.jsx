import React from 'react'
import { useLocation } from "react-router-dom";
import { PageHeader, Button, Card } from '../../components/ui';




const Dashboard = () => {
  const titles = {
  "/dashboard": "Dashboard",
  "/vendors": "Vendors",
  "/billing-config": "Billing Configuration",
  "/billing-jobs": "Billing Jobs",
};

const { pathname } = useLocation();
  return (
    <>
    <PageHeader
        title="Dashboard"
        description="Monitor billing activity and platform health."
        actions={<Button>+ New Vendor</Button>}
      />
      <Card>
        Dashboard Content
      </Card>
    </>
  )
}

export default Dashboard