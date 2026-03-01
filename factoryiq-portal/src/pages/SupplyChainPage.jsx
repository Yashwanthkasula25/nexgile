import { useDispatch, useSelector } from "react-redux";
import CrudPanel from "../components/dashboard/CrudPanel";
import { createModuleItem, deleteModuleItem, updateModuleItem } from "../store/moduleCrudSlice";

const fields = [
  { key: "id", label: "Row ID" },
  { key: "poNumber", label: "PO Number" },
  { key: "supplier", label: "Supplier" },
  { key: "status", label: "Status" },
  { key: "eta", label: "ETA" },
  { key: "site", label: "Site" },
];

function SupplyChainPage() {
  const dispatch = useDispatch();
  const rows = useSelector((state) => state.moduleCrud.supplychain);

  return (
    <>
      <h2>Supply Chain & Materials Visibility - CRUD</h2>
      <CrudPanel
        title="Supply Chain Rows"
        rows={rows}
        fields={fields}
        onCreate={(item) => dispatch(createModuleItem({ module: "supplychain", item }))}
        onUpdate={(id, changes) => dispatch(updateModuleItem({ module: "supplychain", id, changes }))}
        onDelete={(id) => dispatch(deleteModuleItem({ module: "supplychain", id }))}
      />
    </>
  );
}

export default SupplyChainPage;
