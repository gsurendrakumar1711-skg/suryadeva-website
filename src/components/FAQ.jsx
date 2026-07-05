import { HelpCircle } from "lucide-react";
import { faqs } from "../data/siteData";

function FAQ() {
  return (
    <section className="faq section">
      <p className="sectionTag">FAQ</p>
      <h2>Common Questions</h2>

      <div className="faqGrid">
        {faqs.map((item) => (
          <div className="faqCard" key={item.question}>
            <HelpCircle />
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;