import { Eye, MessageCircle, CheckCircle } from "lucide-react";
import { company } from "../data/siteData";

function Hero() {
  const message = `Hello ${company.name},

Greetings.

We are interested in your electrical panel manufacturing services and would like to request a quotation.

Please contact us for further discussion.

Thank you.`;

  const whatsappLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section id="home" className="hero">
      <div className="heroOverlay"></div>

      <div className="heroContent">
        <p className="tagline">{company.tagline}</p>

        <h1>
          Reliable Electrical <br />
          <span>Panel Board Solutions</span>
        </h1>

        <p className="heroText">{company.description}</p>

        <div className="heroActions">
          <a className="primaryBtn" href={whatsappLink} target="_blank">
            <MessageCircle size={18} /> Get Quotation
          </a>

          <a className="secondaryBtn" href="#products">
            <Eye size={18} /> View Products
          </a>
        </div>

        <div className="trustLine">
          <CheckCircle size={20} />
          {company.qualityStatement}
        </div>
      </div>
    </section>
  );
}

export default Hero;