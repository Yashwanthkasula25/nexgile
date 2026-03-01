import { useDispatch, useSelector } from "react-redux";
import CrudPanel from "../components/dashboard/CrudPanel";
import { createModuleItem, deleteModuleItem, updateModuleItem } from "../store/moduleCrudSlice";

const fields = [
  { key: "id", label: "Row ID" },
  { key: "site", label: "Site" },
  { key: "oee", label: "OEE", type: "number" },
  { key: "wip", label: "WIP", type: "number" },
  { key: "yield", label: "Yield", type: "number" },
];

function ProductionPage() {
  const dispatch = useDispatch();
  const rows = useSelector((state) => state.moduleCrud.production);

  return (
    <>
      <h2>Production Visibility - CRUD</h2>
      <CrudPanel
        title="Production Rows"
        rows={rows}
        fields={fields}
        onCreate={(item) => dispatch(createModuleItem({ module: "production", item }))}
        onUpdate={(id, changes) => dispatch(updateModuleItem({ module: "production", id, changes }))}
        onDelete={(id) => dispatch(deleteModuleItem({ module: "production", id }))}
      />
    </>
  );
}

export default ProductionPage;
