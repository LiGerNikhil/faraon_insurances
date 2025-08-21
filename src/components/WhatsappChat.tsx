// src/components/WhatsappChat.tsx
import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

// Define the type for the component props
interface WhatsappChatProps {}

const WhatsappChat: React.FC<WhatsappChatProps> = () => {
  // Replace this with your actual phone number, including the country code
  // without any special characters like +, -, or spaces.
  // Example: for a U.S. number, it would be '15551234567'
  const phoneNumber = '1234567890'; 

  // The pre-filled message template.
  // Use encodeURIComponent to handle spaces and special characters.
  const message = encodeURIComponent('Hello, I am interested in your insurance services. Could you please provide more information?');

  // Construct the full WhatsApp API URL
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a 
      href={whatsappUrl} 
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-green-500 text-white shadow-lg transition-transform transform hover:scale-110"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={32} />
    </a>
  );
};

export default WhatsappChat;