import {
  Mail,
  MessageCircle,
  Phone,
  Download
} from "lucide-react";
import { company } from "../data/siteData";

function Footer() {
  const message = `Hello ${company.name}, I would like to know more about your electrical panel manufacturing services.`;
  const whatsappLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <footer id="contact" className="footer">
      <div>
        <img src={company.logo} className="footerLogo" alt={company.name} />
        <p>{company.description}</p>
      </div>

      <div>
        <h3>Contact Details</h3>
        <p><Phone size={16} /> +91 {company.phone}</p>
        <p><Mail size={16} /> {company.email}</p>
      </div>

      <div className="footerActions">

<a href={whatsappLink} target="_blank" className="footerBtn">
<MessageCircle size={18}/>
WhatsApp Quotation
</a>

<a
href="/documents/suryadeva-catalogue.pdf"
download
className="footerBtn outline"
>
<Download size={18}/>
Download Catalogue
</a>

</div>
    </footer>
  );
}

export default Footer;