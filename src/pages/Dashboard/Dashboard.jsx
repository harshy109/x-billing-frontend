import React from 'react'
import { useLocation } from "react-router-dom";
import Button from '../../components/ui/Button';



const Dashboard = () => {
  const titles = {
  "/dashboard": "Dashboard",
  "/vendors": "Vendors",
  "/billing-config": "Billing Configuration",
  "/billing-jobs": "Billing Jobs",
};

const { pathname } = useLocation();
  return (
    <div>Dashboard
      <h2>{titles[pathname]}</h2>
      <Button>
        Primary
      </Button>
      <Button variant="secondary">
        Secondary
      </Button>

      <Button variant="danger">
        Delete
      </Button>

      <Button loading>
        Save
      </Button>
    </div>
  )
}

export default Dashboard