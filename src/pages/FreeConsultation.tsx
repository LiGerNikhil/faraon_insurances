import React from "react";

const FreeConsultation: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-primary">Free Consultation</h1>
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
          <label className="block text-gray-700">Phone</label>
          <input
            type="tel"
            className="w-full border p-2 rounded"
            placeholder="Enter phone number"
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
        <div>
          <label className="block text-gray-700">Message</label>
          <textarea
            className="w-full border p-2 rounded"
            rows={4}
            placeholder="Write your message"
          />
        </div>
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Request Consultation
        </button>
      </form>
    </div>
  );
};

export default FreeConsultation;
