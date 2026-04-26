import { getContent } from "../lib/content";

export default function HomePage() {
  const c = getContent();
  return (
    <>
      <header className="hero">
        <div className="container">
          {(c.review_count ?? 0) > 0 && (
            <div className="reviews-badge">
              ★ {(c.rating ?? 0).toFixed(1)} · {c.review_count} reviews
            </div>
          )}
          <h1 style={{ marginTop: 16 }}>{c.name}</h1>
          <p className="tagline">{c.tagline}</p>
          <a className="cta" href={`tel:${c.phone}`}>Call {c.phone}</a>
        </div>
      </header>

      <section className="section about">
        <div className="container">
          <h2>About</h2>
          <p>{c.about}</p>
        </div>
      </section>

      <section className="section services">
        <div className="container">
          <h2>What we do</h2>
          <div className="services-grid">
            {c.services.map((s, i) => (
              <div key={i} className="service-card">
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="container">
          <h2>Visit us</h2>
          <div className="contact-grid">
            <div className="contact-item">
              <div className="label">Address</div>
              <div className="value">{c.address}</div>
            </div>
            <div className="contact-item">
              <div className="label">Phone</div>
              <div className="value">{c.phone}</div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} {c.name} · {c.city}, {c.state}
      </footer>
    </>
  );
}
