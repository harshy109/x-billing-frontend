import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { auditService } from "../../services/auditService";
import { Badge, Button, Card, PageHeader } from "../../components/ui";
import { ArrowLeft } from "lucide-react";

import styles from "./AuditDetail.module.css";

const eventBadgeVariant = {
  BILLING_CREATED: "success",
  BILLING_UPDATED: "warning",
  BILLING_DELETED: "danger",
  CONFIG_CREATED: "success",
  CONFIG_UPDATED: "warning",
  CONFIG_DELETED: "danger",
  VENDOR_CREATED: "success",
  VENDOR_UPDATED: "warning",
  VENDOR_DELETED: "danger",
};

function AuditDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [auditDetail, setAuditDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAuditDetail();
  }, [id]);

  async function fetchAuditDetail() {
    try {
      setLoading(true);
      setError(null);
      const response = await auditService.getAuditLogById(id);
      setAuditDetail(response.data.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load audit detail.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div>
        <PageHeader
          title="Audit Detail"
          actions={
            <Button variant="secondary" onClick={() => navigate("/audit")}>
              <ArrowLeft size={16} />
              Back to Logs
            </Button>
          }
        />
        <Card>
          <p>Loading audit detail...</p>
        </Card>
      </div>
    );
  }

  if (error || !auditDetail) {
    return (
      <div>
        <PageHeader
          title="Audit Detail"
          actions={
            <Button variant="secondary" onClick={() => navigate("/audit")}>
              <ArrowLeft size={16} />
              Back to Logs
            </Button>
          }
        />
        <Card>
          <p>{error || "Audit log not found."}</p>
        </Card>
      </div>
    );
  }

  const payload = auditDetail.payload || {};

  return (
    <div>
      <PageHeader
        title="Audit Detail"
        description="Detailed view of a single audit event."
        actions={
          <Button variant="secondary" onClick={() => navigate("/audit")}>
            <ArrowLeft size={16} />
            Back to Logs
          </Button>
        }
      />

      {/* Summary Card */}
      <Card className={styles.summaryCard}>
        <div className={styles.summaryHeader}>
          <div className={styles.eventSection}>
            <span className={styles.fieldLabel}>Event</span>
            <Badge
              variant={eventBadgeVariant[auditDetail.event] || "default"}
            >
              {auditDetail.event}
            </Badge>
          </div>
          <div className={styles.timestampSection}>
            <span className={styles.fieldLabel}>Timestamp</span>
            <span className={styles.timestampValue}>
              {new Date(auditDetail.createdAt).toLocaleString()}
            </span>
          </div>
        </div>
      </Card>

      {/* Key-Value Details */}
      <Card>
        <h3 className={styles.sectionTitle}>Reference IDs</h3>
        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <p className={styles.label}>Audit ID</p>
            <code className={styles.value}>{auditDetail._id}</code>
          </div>
          <div className={styles.detailItem}>
            <p className={styles.label}>Vendor ID</p>
            <code className={styles.value}>
              {auditDetail.vendorId || "—"}
            </code>
          </div>
          <div className={styles.detailItem}>
            <p className={styles.label}>Billing ID</p>
            <code className={styles.value}>
              {auditDetail.billingId || "—"}
            </code>
          </div>
          {payload.version !== undefined && (
            <div className={styles.detailItem}>
              <p className={styles.label}>Version</p>
              <span className={styles.value}>{payload.version}</span>
            </div>
          )}
          {payload.vendorName && (
            <div className={styles.detailItem}>
              <p className={styles.label}>Vendor Name</p>
              <span className={styles.value}>{payload.vendorName}</span>
            </div>
          )}
          {payload.billingType && (
            <div className={styles.detailItem}>
              <p className={styles.label}>Billing Type</p>
              <span className={styles.value}>{payload.billingType}</span>
            </div>
          )}
        </div>
      </Card>

      {/* Full Payload */}
      <Card className={styles.summaryCard}>
        <h3 className={styles.sectionTitle}>Full Event Payload</h3>
        <pre className={styles.payload}>
          {JSON.stringify(auditDetail.payload || {}, null, 2)}
        </pre>
      </Card>
    </div>
  );
}

export default AuditDetail;