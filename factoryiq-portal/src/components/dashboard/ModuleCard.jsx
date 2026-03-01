function ModuleCard({ title, items, index = 0 }) {
  return (
    <section className="card module-card" style={{ "--accent-i": index }}>
      <div className="module-card-head">
        <h3>{title}</h3>
      </div>
      <ul className="module-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default ModuleCard;
