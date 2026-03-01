import { useMemo, useState } from "react";

function asInputValue(value, type) {
  if (type === "number") return value ?? "";
  return String(value ?? "");
}

function parseInputValue(value, type) {
  if (type === "number") {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return value;
}

function buildInitial(fields, seed = {}) {
  const out = {};
  fields.forEach((f) => {
    out[f.key] = seed[f.key] ?? (f.type === "number" ? 0 : "");
  });
  return out;
}

function CrudPanel({ title, rows, fields, onCreate, onUpdate, onDelete }) {
  const createInitial = useMemo(() => buildInitial(fields), [fields]);
  const [form, setForm] = useState(createInitial);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(createInitial);
  const tableGrid = useMemo(
    () => ({ gridTemplateColumns: `repeat(${fields.length}, minmax(0, 1fr)) minmax(150px, 220px)` }),
    [fields]
  );

  const startEdit = (row) => {
    setEditingId(row.id);
    setEditForm(buildInitial(fields, row));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(createInitial);
  };

  const submitCreate = () => {
    onCreate(form);
    setForm(createInitial);
  };

  const submitUpdate = () => {
    onUpdate(editingId, editForm);
    cancelEdit();
  };

  return (
    <section className="card">
      <h3>{title}</h3>
      <div className="grid">
        {fields.map((f) => (
          <label key={`create-${f.key}`}>
            {f.label}
            <input
              value={asInputValue(form[f.key], f.type)}
              onChange={(e) =>
                setForm({
                  ...form,
                  [f.key]: parseInputValue(e.target.value, f.type),
                })
              }
            />
          </label>
        ))}
      </div>
      <button onClick={submitCreate}>Create</button>

      <div className="crud-table">
        <div className="crud-header" style={tableGrid}>
          {fields.map((f) => (
            <strong key={`head-${f.key}`}>{f.label}</strong>
          ))}
          <strong>Actions</strong>
        </div>
        {rows.map((row) => {
          const isEditing = editingId === row.id;
          return (
            <div key={row.id} className="crud-row" style={tableGrid}>
              {fields.map((f) => (
                <div key={`${row.id}-${f.key}`}>
                  {isEditing ? (
                    <input
                      value={asInputValue(editForm[f.key], f.type)}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          [f.key]: parseInputValue(e.target.value, f.type),
                        })
                      }
                    />
                  ) : (
                    row[f.key]
                  )}
                </div>
              ))}
              <div className="inline-actions">
                {isEditing ? (
                  <>
                    <button onClick={submitUpdate}>Save</button>
                    <button className="secondary" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="secondary" onClick={() => startEdit(row)}>
                      Edit
                    </button>
                    <button onClick={() => onDelete(row.id)}>Delete</button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CrudPanel;
