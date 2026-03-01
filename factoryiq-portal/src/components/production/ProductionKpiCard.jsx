function ProductionKpiCard({ data }) {
  return (
    <div className="card">
      <strong>{data.site}</strong>
      <div>OEE: {data.oee}%</div>
      <div>WIP: {data.wip}</div>
      <div>Yield: {data.yield}%</div>
    </div>
  );
}

export default ProductionKpiCard;
