// src/pages/ReferFriend.tsx
import { useState } from "react";

export default function ReferFriend() {
  const [formData, setFormData] = useState({
    yourFirstName: "",
    yourLastName: "",
    yourEmail: "",
    friendFirstName: "",
    friendLastName: "",
    friendEmail: "",
    friendPhone: "",
    agree: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for referring a friend!");
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-4xl font-bold text-center mb-6 text-blue-800">
        Refer a Friend to Our Agency
      </h1>
      <p className="text-center text-gray-700 mb-8">
        There is no greater compliment you could give us than referring a friend
        to our agency. Thank you.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-2xl p-8 space-y-6"
      >
        {/* About You */}
        <h2 className="text-2xl font-semibold text-blue-700">About You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700">First Name *</label>
            <input
              type="text"
              name="yourFirstName"
              value={formData.yourFirstName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-gray-700">Last Name *</label>
            <input
              type="text"
              name="yourLastName"
              value={formData.yourLastName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>
        <div>
          <label className="block text-gray-700">Your Email *</label>
          <input
            type="email"
            name="yourEmail"
            value={formData.yourEmail}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          />
        </div>

        {/* About Friend */}
        <h2 className="text-2xl font-semibold text-blue-700">About Your Friend</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700">First Name *</label>
            <input
              type="text"
              name="friendFirstName"
              value={formData.friendFirstName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-gray-700">Last Name *</label>
            <input
              type="text"
              name="friendLastName"
              value={formData.friendLastName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>
        <div>
          <label className="block text-gray-700">Friend's Email *</label>
          <input
            type="email"
            name="friendEmail"
            value={formData.friendEmail}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          />
        </div>
        <div>
          <label className="block text-gray-700">Friend's Phone</label>
          <input
            type="tel"
            name="friendPhone"
            value={formData.friendPhone}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        {/* Checkbox */}
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            required
          />
          <span className="text-gray-600 text-sm">
            I agree to the terms and conditions provided by the company. By
            providing my phone number, I consent to receive text messages from
            the business.
          </span>
        </div>

        {/* Disclaimer */}
        <div className="text-xs text-gray-500 space-y-2 bg-gray-50 p-4 rounded-lg">
          <p>
            Disclaimer: By providing my phone number to “Faraon Industries Inc.”,
            I agree and acknowledge that “Supreme Limo Service” may send text
            messages to my wireless phone number for any purpose. Message and
            data rates may apply. Message frequency will vary, and you will be
            able to Opt-out by replying “STOP”. For more information on how your
            data will be handled please see our privacy policy.
          </p>
          <p>
            Privacy Policy: No mobile information will be shared with third
            parties/affiliates for marketing/promotional purposes. All the above
            categories exclude text messaging originator opt-in data and
            consent; this information will not be shared with any third parties.
          </p>
          <p className="font-semibold">🔒 Your information is secure.</p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
        >
          Refer us!
        </button>
      </form>
    </div>
  );
}
