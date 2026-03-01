import { useSelector } from "react-redux";

function ProgramHealthPanel() {
  const projects = useSelector((state) => state.program.projects);

  return (
    <div className="card">
      <h3>Program Health</h3>
      <div className="grid">
        {projects.map((p) => (
          <div key={p.id} className="card">
            <strong>{p.name}</strong>
            <div>ID: {p.id}</div>
            <div>Stage: {p.stage}</div>
            <div>Health: {p.health}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgramHealthPanel;
