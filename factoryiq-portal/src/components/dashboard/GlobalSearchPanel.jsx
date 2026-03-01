import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const defaultFilters = { type: "all", module: "all", status: "all", site: "all" };

function normalize(v) {
  return String(v || "").toLowerCase();
}

function GlobalSearchPanel({ records, savedViews, onSaveView }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [viewName, setViewName] = useState("");
  const [filters, setFilters] = useState(defaultFilters);

  const modules = Array.from(new Set(records.map((r) => r.module)));
  const types = Array.from(new Set(records.map((r) => r.type)));
  const sites = Array.from(new Set(records.map((r) => r.site)));
  const statuses = Array.from(new Set(records.map((r) => r.status)));

  const filtered = useMemo(() => {
    return records.filter((r) => {
      const q = normalize(query);
      const matchesQuery =
        !q ||
        normalize(r.id).includes(q) ||
        normalize(r.title).includes(q) ||
        normalize(r.project).includes(q) ||
        (Array.isArray(r.tags) ? r.tags : []).some((t) => normalize(t).includes(q));
      const matchesType = filters.type === "all" || r.type === filters.type;
      const matchesModule = filters.module === "all" || r.module === filters.module;
      const matchesStatus = filters.status === "all" || r.status === filters.status;
      const matchesSite = filters.site === "all" || r.site === filters.site;
      return matchesQuery && matchesType && matchesModule && matchesStatus && matchesSite;
    });
  }, [records, query, filters]);

  const handleApplySavedView = (id) => {
    const target = savedViews.find((v) => v.id === id);
    if (!target) return;
    setQuery(target.query);
    setFilters(target.filters);
  };

  const handleSaveView = () => {
    const name = viewName.trim();
    if (!name) return;
    onSaveView({ name, query, filters });
    setViewName("");
  };

  const moduleRoute = (moduleName) => {
    if (moduleName === "supplychain") return "/supply-chain";
    return `/${moduleName}`;
  };

  return (
    <section className="card">
      <h3>Search & Navigation</h3>
      <div className="grid">
        <label>
          Global Search
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, documents, issues, parts..."
          />
        </label>
        <label>
          Type
          <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
            <option value="all">All</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label>
          Module
          <select value={filters.module} onChange={(e) => setFilters({ ...filters, module: e.target.value })}>
            <option value="all">All</option>
            {modules.map((moduleName) => (
              <option key={moduleName} value={moduleName}>
                {moduleName}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="all">All</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label>
          Site
          <select value={filters.site} onChange={(e) => setFilters({ ...filters, site: e.target.value })}>
            <option value="all">All</option>
            {sites.map((site) => (
              <option key={site} value={site}>
                {site}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="section-head">
        <strong>{filtered.length} results</strong>
        <div className="inline-actions">
          <select defaultValue="" onChange={(e) => handleApplySavedView(e.target.value)}>
            <option value="" disabled>
              Apply saved view
            </option>
            {savedViews.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
          <input
            value={viewName}
            onChange={(e) => setViewName(e.target.value)}
            placeholder="Saved view name"
            style={{ width: 160 }}
          />
          <button onClick={handleSaveView}>Save View</button>
        </div>
      </div>

      <div className="search-results">
        {filtered.map((record) => (
          <div key={record.id} className="result-row">
            <div>
              <strong>{record.id}</strong> | {record.title}
              <div>
                {record.project} | {record.site} | {record.type} | {record.status}
              </div>
            </div>
            <button className="secondary" onClick={() => navigate(moduleRoute(record.module))}>
              Open Module
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GlobalSearchPanel;
