function downloadJsonFile(fileName, payload) {
  const content = JSON.stringify(payload, null, 2);
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

function BulkDownloadPanel({ packages, records, user }) {
  const isAdmin = user?.role === "admin";

  const handleDownload = (pkg) => {
    const scopedRecords = records.filter((r) => pkg.artifactTypes.includes(r.type));
    downloadJsonFile(
      `${pkg.packageType}-bundle-${new Date().toISOString().slice(0, 10)}.json`,
      {
        packageId: pkg.id,
        packageName: pkg.name,
        generatedBy: user?.name,
        role: user?.role,
        generatedAt: new Date().toISOString(),
        itemCount: scopedRecords.length,
        items: scopedRecords,
      }
    );
  };

  return (
    <section className="card">
      <h3>Bulk Download Packages</h3>
      <p>
        Download release-ready bundles. Customers receive only permitted project/site artifacts; admin gets full
        scope.
      </p>
      <div className="grid">
        {packages.map((pkg) => (
          <div key={pkg.id} className="card mini-card">
            <strong>{pkg.name}</strong>
            <div>{pkg.description}</div>
            <small>Types: {pkg.artifactTypes.join(", ")}</small>
            <div style={{ marginTop: 10 }}>
              <button onClick={() => handleDownload(pkg)}>
                Download {isAdmin ? "Full" : "Scoped"} Package
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BulkDownloadPanel;
