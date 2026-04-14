import Image from 'next/image';

const collections = [
  {
    title: 'Sparkling',
    subtitle: 'Shine with diamonds and gold',
    image: 'https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw3fd145e1/homepage/tanishq-collections/sparkling-desktop.jpg',
  },
  {
    title: 'Sub 50K',
    subtitle: 'Beautiful jewellery under ₹50,000',
    image: 'https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dwc1e18ae2/homepage/tanishq-collections/sub-50k-desktop.jpg',
  },
  {
    title: 'Stunning Earrings',
    subtitle: 'Everyday drops and statement studs',
    image: 'https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dwfba22b76/homepage/tanishq-collections/stunning-every-ear.jpg',
  },
  {
    title: 'Dailywear Chains',
    subtitle: 'Comfortable gold chains for every day',
    image: 'https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw1eded5b5/homepage/tanishq-collections/dailywear-chains.jpg',
  },
];

const featured = [
  {
    name: 'Rivaah™ Bridal Set',
    style: 'Wedding Classics',
    image: 'https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw3fd145e1/homepage/tanishq-collections/sparkling-desktop.jpg',
  },
  {
    name: 'Minimal Pendant',
    style: 'Modern Elegance',
    image: 'http://tyaani.com/cdn/shop/files/TN00073TE00125MODELSET_69812ac0-44c6-4854-9b1d-817dcb2fe617.jpg?v=1745834912',
  },
  {
    name: 'Gifting Collection',
    style: 'Special Occasion',
    image: 'http://tyaani.com/cdn/shop/files/TE00125MODEL.jpg?v=1746008577',
  },
];

const reasons = [
  {
    title: 'Craftsmanship',
    description: 'Premium gold and diamond jewellery made with precision.',
  },
  {
    title: 'Authenticity',
    description: 'Certified jewellery with trusted guarantees included.',
  },
  {
    title: 'Exclusive Collections',
    description: 'Curated designs for every occasion and celebration.',
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Signature Collections</span>
          <h1>Discover jewellery inspired by real curated designs.</h1>
          <p>Explore sparkling diamond sets, bridal favourites and everyday gold jewellery with a refined storefront presentation.</p>
          <div className="hero-actions">
            <a className="button primary" href="#collections">Shop Collections</a>
            <a className="button secondary" href="#about">Our Story</a>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src="https://amyrasilver.in/cdn/shop/files/DSC02847.jpg?v=1691395040"
            alt="Jewellery model"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="hero-img"
          />
        </div>
      </section>

      <section id="collections" className="section collections-section">
        <div className="section-header">
          <p className="section-label">Popular collections</p>
          <h2>Shop jewellery by category</h2>
        </div>
        <div className="grid cards-grid">
          {collections.map((item) => (
            <article key={item.title} className="card collection-card">
              <div className="card-image">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 350px" className="card-img" />
              </div>
              <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-header">
          <p className="section-label">Featured styles</p>
          <h2>Designer picks from curated collections</h2>
        </div>
        <div className="grid featured-grid">
          {featured.map((item) => (
            <article key={item.name} className="product-card">
              <div className="product-image">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="card-img"
                />
              </div>
              <div className="product-info">
                <span>{item.style}</span>
                <h3>{item.name}</h3>
                <a className="link-button" href="#">View details</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="about-copy">
          <span className="section-label">Why choose us</span>
          <h2>Authentic jewellery with a modern luxury experience.</h2>
          <p>From heritage bridal collections to everyday gold jewellery, our design showcases trusted craftsmanship and premium finishing.</p>
          <div className="feature-list">
            {reasons.map((item) => (
              <div key={item.title} className="feature-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="about-image">
          <Image
            src="https://i.pinimg.com/736x/83/cc/9b/83cc9b55ce1938a290fc146681a9af41.jpg"
            alt="Jewellery product"
            fill
            sizes="(max-width: 1024px) 100vw, 500px"
            className="card-img"
          />
        </div>
      </section>

      <section className="section cta-section">
        <div>
          <span className="section-label">New arrival</span>
          <h2>Find the perfect jewellery for your next celebration.</h2>
          <p>Explore curated collections, signature designs and premium jewellery gifts.</p>
        </div>
        <a className="button primary" href="#collections">Explore now</a>
      </section>

      <footer className="footer">
        <div>
          <p className="footer-title">Design-inspired</p>
          <p>Premium jewellery showcase built with Next.js and curated collection imagery.</p>
        </div>
        <div className="footer-links">
          <a href="#collections">Collections</a>
          <a href="#about">About</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </main>
  );
}
