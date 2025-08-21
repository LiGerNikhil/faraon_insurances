import React from "react";

const MakePayment: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-primary">Make a Payment</h1>
      <form className="space-y-4 max-w-lg bg-white p-6 rounded-lg shadow">
        <div>
          <label className="block text-gray-700">Full Name</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            placeholder="Enter your name"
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
          <label className="block text-gray-700">Amount</label>
          <input
            type="number"
            className="w-full border p-2 rounded"
            placeholder="Enter amount"
          />
        </div>
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Pay Now
        </button>
      </form>
    </div>
  );
};

export default MakePayment;
