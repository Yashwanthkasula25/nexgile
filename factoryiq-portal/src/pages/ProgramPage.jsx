import { useDispatch, useSelector } from "react-redux";
import CrudPanel from "../components/dashboard/CrudPanel";
import { createModuleItem, deleteModuleItem, updateModuleItem } from "../store/moduleCrudSlice";

const fields = [
  { key: "id", label: "Program ID" },
  { key: "name", label: "Name" },
  { key: "health", label: "Health" },
  { key: "stage", label: "Stage" },
  { key: "owner", label: "Owner" },
];

function ProgramPage() {
  const dispatch = useDispatch();
  const rows = useSelector((state) => state.moduleCrud.program);

  return (
    <>
      <h2>Program / Project Tracking - CRUD</h2>
      <CrudPanel
        title="Programs"
        rows={rows}
        fields={fields}
        onCreate={(item) => dispatch(createModuleItem({ module: "program", item }))}
        onUpdate={(id, changes) => dispatch(updateModuleItem({ module: "program", id, changes }))}
        onDelete={(id) => dispatch(deleteModuleItem({ module: "program", id }))}
      />
    </>
  );
}

export default ProgramPage;
