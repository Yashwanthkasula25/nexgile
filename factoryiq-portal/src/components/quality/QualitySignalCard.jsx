function QualitySignalCard({ signals }) {
  return (
    <div className="card">
      <h3>Quality Signals</h3>
      <div>NCR Open: {signals.ncrOpen}</div>
      <div>CAPA Open: {signals.capaOpen}</div>
      <div>First Pass Yield: {signals.firstPassYield}%</div>
      <div>Escaped Defects: {signals.escapedDefects}</div>
    </div>
  );
}

export default QualitySignalCard;
