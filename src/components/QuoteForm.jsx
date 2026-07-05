import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { company, products } from "../data/siteData";

function QuoteForm() {
  const [form, setForm] = useState({
    panelType: "PCC Panel",
    rating: "",
    quantity: "",
    brand: "L&T / Customer Preferred",
    location: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const whatsappMessage = `Hello ${company.name},

Greetings.

We are interested in your electrical panel manufacturing services and would like to request a quotation.

Requirement Details:
• Panel Type: ${form.panelType}
• Panel Rating: ${form.rating}
• Quantity: ${form.quantity}
• Preferred Component Brand: ${form.brand}
• Project Location: ${form.location}
• Additional Requirement: ${form.message}

Kindly share technical details, estimated delivery time, and commercial quotation.

Thank you.`;

  const whatsappLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section id="quote" className="quote section">
      <div className="quoteBox">
        <p className="sectionTag">REQUEST QUOTATION</p>
        <h2>Get a Customized Panel Board Quotation</h2>
        <p>
          Fill your requirement below and send it directly to us on WhatsApp.
        </p>

        <div className="quoteForm">
          <select name="panelType" value={form.panelType} onChange={handleChange}>
            {products.map((product) => (
              <option key={product.id}>{product.title}</option>
            ))}
            <option>Custom Electrical Panel</option>
          </select>

          <input
            name="rating"
            placeholder="Panel Rating Eg: 250A, 400A, 630A"
            value={form.rating}
            onChange={handleChange}
          />

          <input
            name="quantity"
            placeholder="Quantity Eg: 1, 2, 5"
            value={form.quantity}
            onChange={handleChange}
          />

          <input
            name="brand"
            placeholder="Preferred Brand Eg: L&T, Schneider, ABB"
            value={form.brand}
            onChange={handleChange}
          />

          <input
            name="location"
            placeholder="Project Location"
            value={form.location}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Additional requirement / specifications"
            value={form.message}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="quoteActions">
          <a className="primaryBtn" href={whatsappLink} target="_blank">
            <MessageCircle size={18} /> Send Quotation Request
          </a>

          <a className="secondaryBtn" href={`tel:+91${company.phone}`}>
            <Phone size={18} /> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default QuoteForm;