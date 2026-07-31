import styles from "./Vendors.module.css";
import { Badge } from "../../components/ui";
import {Eye, SquarePen, Trash2} from "lucide-react"
import { vendorService } from "../../services/vendorService";
import { useNavigate } from "react-router-dom";
function VendorRow({ vendor, status, id , onDeleteSuccess}) {
  const navigate = useNavigate();

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this vendor?")) return;

    try {
      await vendorService.deleteVendor(id);
      await onDeleteSuccess();
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <tr>
      <td>{vendor.vendorCode}</td>
      <td>{vendor.vendorName}</td>
      <td>{vendor.businessType}</td>
      <td>{vendor.country}</td>

      <td>
        <Badge
          variant={status === "ACTIVE" ? "success" : "danger"}
        >
          {status}
        </Badge>
      </td>
      <td>
        <div className={styles.actions}>
          <Eye onClick={() => navigate(`/vendors/${id}`)}/>
          <SquarePen onClick={() => navigate(`/vendors/${id}/edit`)}/>
          <Trash2 onClick={() => handleDelete(id)}/>
            {/* <Button onClick={() => navigate(`/vendors/${vendor._id}/edit`)}>
                Edit
            </Button> */}
        </div>
      </td>
    </tr>
  );
}

export default VendorRow;
