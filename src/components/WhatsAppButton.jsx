import { FaWhatsapp } from "react-icons/fa";
import "../styles/WhatsAppButton.css";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2348128892107?text=Hi%20Sunday,%20I%20found%20your%20portfolio%20and%20I'd%20like%20to%20discuss%20a%20project."
      className="whatsapp-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsAppButton;