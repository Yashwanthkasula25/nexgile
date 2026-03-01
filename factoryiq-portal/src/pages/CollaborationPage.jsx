import { useDispatch, useSelector } from "react-redux";
import CrudPanel from "../components/dashboard/CrudPanel";
import { createModuleItem, deleteModuleItem, updateModuleItem } from "../store/moduleCrudSlice";

const fields = [
  { key: "id", label: "Thread ID" },
  { key: "thread", label: "Thread" },
  { key: "module", label: "Module" },
  { key: "owner", label: "Owner" },
  { key: "status", label: "Status" },
  { key: "attachments", label: "Attachments", type: "number" },
];

function CollaborationPage() {
  const dispatch = useDispatch();
  const rows = useSelector((state) => state.moduleCrud.collaboration);

  return (
    <>
      <h2>Collaboration, Documents & Knowledge - CRUD</h2>
      <CrudPanel
        title="Collaboration Threads"
        rows={rows}
        fields={fields}
        onCreate={(item) => dispatch(createModuleItem({ module: "collaboration", item }))}
        onUpdate={(id, changes) => dispatch(updateModuleItem({ module: "collaboration", id, changes }))}
        onDelete={(id) => dispatch(deleteModuleItem({ module: "collaboration", id }))}
      />
    </>
  );
}

export default CollaborationPage;
