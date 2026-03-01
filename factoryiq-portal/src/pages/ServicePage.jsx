import { useDispatch, useSelector } from "react-redux";
import CrudPanel from "../components/dashboard/CrudPanel";
import { createModuleItem, deleteModuleItem, updateModuleItem } from "../store/moduleCrudSlice";

const fields = [
  { key: "id", label: "Case ID" },
  { key: "rma", label: "RMA" },
  { key: "serial", label: "Serial" },
  { key: "status", label: "Status" },
  { key: "tatDays", label: "TAT Days", type: "number" },
  { key: "owner", label: "Owner" },
];

function ServicePage() {
  const dispatch = useDispatch();
  const rows = useSelector((state) => state.moduleCrud.service);

  return (
    <>
      <h2>After-Sales Service - CRUD</h2>
      <CrudPanel
        title="Service Cases"
        rows={rows}
        fields={fields}
        onCreate={(item) => dispatch(createModuleItem({ module: "service", item }))}
        onUpdate={(id, changes) => dispatch(updateModuleItem({ module: "service", id, changes }))}
        onDelete={(id) => dispatch(deleteModuleItem({ module: "service", id }))}
      />
    </>
  );
}

export default ServicePage;
