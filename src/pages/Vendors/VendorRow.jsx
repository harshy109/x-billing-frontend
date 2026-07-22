import styles from "./Vendors.module.css";
import { Badge } from "../../components/ui";
function VendorRow({ vendor }) {
  return (
    <tr>
      <td>{vendor.code}</td>
      <td>{vendor.name}</td>
      <td>{vendor.type}</td>
      <td>{vendor.country}</td>

      <td>
        <Badge
          variant={vendor.status === "Active" ? "success" : "danger"}
        >
          {vendor.status}
        </Badge>
      </td>
    </tr>
  );
}

export default VendorRow;