import { MessageCircle, CheckCircle } from "lucide-react";
import { company, products } from "../data/siteData";

function Products() {
  const createProductQuote = (productName) => {
    const message = `Hello ${company.name},

Greetings.

We are interested in your ${productName} manufacturing service.

Please share:
• Technical details
• Available specifications
• Component options
• Delivery timeline
• Commercial quotation

Thank you.`;

    return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="products" className="products section">
      <p className="sectionTag">OUR PRODUCTS</p>
      <h2>Electrical Panel Boards We Manufacture</h2>
      <p className="sectionText">
        Professionally fabricated electrical panels for industrial, commercial,
        and project-based requirements.
      </p>

      <div className="productGrid">
        {products.map((product) => (
          <article className="productCard" key={product.id}>
            <div
              className="productImage"
              style={{ backgroundImage: `url(${product.image})` }}
            ></div>

            <div className="productBody">
              <h3>{product.title}</h3>
              <h4>{product.subtitle}</h4>
              <p>{product.description}</p>

              <div className="productApps">
                {product.applications.map((app) => (
                  <span key={app}>
                    <CheckCircle size={14} /> {app}
                  </span>
                ))}
              </div>

              <a
                className="miniBtn"
                href={createProductQuote(product.title)}
                target="_blank"
              >
                <MessageCircle size={16} /> Ask Quotation
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Products;