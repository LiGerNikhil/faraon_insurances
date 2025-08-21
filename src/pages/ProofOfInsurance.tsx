import React from "react";

const ProofOfInsurance: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-primary">Proof of Insurance</h1>
      <form className="space-y-4 max-w-lg bg-white p-6 rounded-lg shadow">
        <div>
          <label className="block text-gray-700">Company Name</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            placeholder="Enter company name"
          />
        </div>
        <div>
          <label className="block text-gray-700">Policy Number</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            placeholder="Enter policy number"
          />
        </div>
        <div>
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            className="w-full border p-2 rounded"
            placeholder="Enter email"
          />
        </div>
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Request Proof
        </button>
      </form>
    </div>
  );
};

export default ProofOfInsurance;
