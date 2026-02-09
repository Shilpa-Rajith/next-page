import Image from "next/image";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaTruck,
  FaCommentDots,
} from 
"react-icons/fa";

const Contact = () => {
  return (
    <div>
      <Image
          src="/contact-us.png"
        alt="Contact Banner"
        width={1800}
        height={300}
        style={{ width: "100%", height: "auto" }}
      />

      <div className="container py-5">
        <h4 className="fw-bold mb-4">
          Get Help With Your Orders and Issues
        </h4>

        <div className="d-flex flex-column gap-4">

          <div className="border p-3 rounded d-flex align-items-center gap-3">
            <FaTruck size={30} />
            <p className="mb-0">
              My Order:{" "}
              <a href="/products" className="fw-semibold text-primary">
                Track Your Order
              </a>
            </p>
          </div>

          <div className="border p-3 rounded d-flex align-items-center gap-3">
            <FaCommentDots size={30} />
            <p className="mb-0">
              Chat With Us
              <FaWhatsapp size={20} color="green" className="mx-2" />
            </p>
          </div>

          <div className="border p-3 rounded d-flex align-items-center gap-3">
            <FaPhoneAlt size={30} />
            <p className="mb-0">
              <a href="tel:+911147366145" className="fw-semibold text-primary">
                +91-1147366145
              </a>
            </p>
          </div>

          <div className="border p-3 rounded d-flex align-items-center gap-3">
            <FaEnvelope size={30} />
            <p className="mb-0">
              <a
                href="mailto:support@yourmail.com"
                className="fw-semibold text-primary"
              >
                support@yourmail.com
              </a>
            </p>
          </div>

        </div>
      </div>
    </div>
    
  );
};

export default Contact;
