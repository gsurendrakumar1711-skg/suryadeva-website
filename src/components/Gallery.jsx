import { products } from "../data/siteData";

function Gallery() {
  return (
    <section id="gallery" className="gallery section">
      <p className="sectionTag">PROJECT GALLERY</p>
      <h2>Our Electrical Panel Work</h2>
      <p className="sectionText">
        A showcase of our manufactured panel boards and product work.
      </p>

      <div className="galleryGrid">
        {products.map((product) => (
          <div className="galleryCard" key={product.id}>
            <img src={product.image} alt={product.title} />
            <div>
              <h3>{product.title}</h3>
              <p>{product.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;