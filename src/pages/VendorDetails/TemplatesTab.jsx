import { Card } from "../../components/ui";
import styles from "./VendorDetails.module.css";

function TemplatesTab() {
  return (
    <Card>
      <div className={styles.emptyState}>
        <h3>No Templates Found</h3>
        <p>Templates for this vendor will appear here.</p>
      </div>
    </Card>
  );
}

export default TemplatesTab;
