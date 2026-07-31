import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader, Button, Card, Badge } from "../../components/ui";
import { auditService } from "../../services/auditService";

import styles from "./Audit.module.css";
import Select from "../../components/ui/Select/Select";

const eventBadgeVariant = {
  "BILLING_CREATED": "success",
  "BILLING_UPDATED": "warning",
  "BILLING_DELETED": "danger",
  "CONFIG_CREATED": "success",
  "CONFIG_UPDATED": "warning",
  "CONFIG_DELETED": "danger",
  "VENDOR_CREATED": "success",
  "VENDOR_UPDATED": "warning",
  "VENDOR_DELETED": "danger",
};
const eventVariant = [
  "BILLING_CREATED",
  "BILLING_UPDATED",
  "BILLING_DELETED",
  "CONFIG_CREATED",
  "CONFIG_UPDATED",
  "CONFIG_DELETED",
  "VENDOR_CREATED",
  "VENDOR_UPDATED",
  "VENDOR_DELETED",
];

function Audit() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [eventFilter, setEventFilter] = useState("");

  useEffect(() => {
    fetchLogs();
  }, [eventFilter]);

  async function fetchLogs() {
    try {
      setLoading(true);
      const params = {};
      if (eventFilter) params.event = eventFilter;

      const response = await auditService.getAuditLogs(params);
      console.log("Audit logs",response);
      setLogs(response.data.data);
      setTotal(response.data.total);
    } catch (error) {
      console.error("Failed to load audit logs:", error);
    } finally {
      setLoading(false);
    }
  }

  // const uniqueEvents = [...new Set(logs.map((l) => l.event))];

  const uniqueEvents = [...new Set(eventVariant.map((l) => l))];

  return (
    <div>
      <PageHeader
        title="Audit Logs"
        description="Track all billing events and configuration changes."
        actions={
          <Button variant="secondary" onClick={() => navigate(-1)}>
            Back
          </Button>
        }
      />

      <Card>
        <div className={styles.toolbar}>
          <div className={styles.filters}>
            <Select
              className={styles.filterSelect}
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
            >
              <option value="">All Events</option>
              {uniqueEvents.map((event) => (
                <option key={event} value={event}>
                  {event}
                </option>
              ))}
            </Select>
          </div>
          <span className={styles.total}>Total: {total}</span>
        </div>

        {loading ? (
          <p>Loading audit logs...</p>
        ) : logs.length === 0 ? (
          <p>No audit logs found.</p>
        ) : (
          <div className={styles.table}>
            <div className={styles.tableHeader}>
              <span className={styles.colEvent}>Event</span>
              <span className={styles.colVendor}>Vendor ID</span>
              <span className={styles.colBilling}>Billing ID</span>
              <span className={styles.colTime}>Timestamp</span>
            </div>
            {logs.map((log) => (
              <div key={log._id} className={styles.tableRow}
              onClick={()=>navigate(`/audit/${log._id}`)}>
                <span className={styles.colEvent}>
                  <Badge
                    variant={
                      eventBadgeVariant[log.event] || "default"
                    }
                  >
                    {log.event}
                  </Badge>
                </span>
                <span className={styles.colVendor}>
                  <code>{log.vendorId ? `${log.vendorId.slice(0, 8)}...` : "—"}</code>
                </span>
                <span className={styles.colBilling}>
                  <code>{log.billingId ? `${log.billingId.slice(0, 8)}...` : "—"}</code>
                </span>
                <span className={styles.colTime}>
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export default Audit;