// src/pages/InsuranceCarriers.tsx
export default function InsuranceCarriers() {
  const carriers = [
    "Progressive",
    "Allstate",
    "State Farm",
    "Geico",
    "Liberty Mutual",
    "Nationwide"
  ];

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Our Insurance Carriers</h1>
      <ul className="list-disc pl-6 space-y-2">
        {carriers.map((carrier, idx) => (
          <li key={idx} className="text-lg">{carrier}</li>
        ))}
      </ul>
    </div>
  );
}
