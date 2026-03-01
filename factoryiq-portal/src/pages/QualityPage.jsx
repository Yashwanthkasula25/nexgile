import { useDispatch, useSelector } from "react-redux";
import CrudPanel from "../components/dashboard/CrudPanel";
import { createModuleItem, deleteModuleItem, updateModuleItem } from "../store/moduleCrudSlice";

const fields = [
  { key: "id", label: "Issue ID" },
  { key: "issueType", label: "Type" },
  { key: "title", label: "Title" },
  { key: "status", label: "Status" },
  { key: "owner", label: "Owner" },
  { key: "site", label: "Site" },
];

function QualityPage() {
  const dispatch = useDispatch();
  const rows = useSelector((state) => state.moduleCrud.quality);

  return (
    <>
      <h2>Quality Management & Compliance - CRUD</h2>
      <CrudPanel
        title="Quality Issues"
        rows={rows}
        fields={fields}
        onCreate={(item) => dispatch(createModuleItem({ module: "quality", item }))}
        onUpdate={(id, changes) => dispatch(updateModuleItem({ module: "quality", id, changes }))}
        onDelete={(id) => dispatch(deleteModuleItem({ module: "quality", id }))}
      />
    </>
  );
}

export default QualityPage;
