import { useState } from "react";

const navItems = [
  ["Home", "#top"],
  ["Sauces", "#sauces"],
  ["Heat Levels", "#heat"],
  ["Markets", "#markets"],
  ["Story", "#story"],
  ["Contact", "#contact"],
];

const sauces = [
  {
    name: "Pineapple Pear Habanero",
    description: "Bright, tropical sweetness with a habanero kick.",
    heat: "Medium-Hot",
    heatLevel: 3,
    tags: ["Tacos", "Grilled chicken", "Fish", "Rice bowls"],
    tone: "sunrise",
    image: "/images/spicy-mike/sauce-pineapple-pear-habanero.jpg",
  },
  {
    name: "Power Pepper Mango",
    description: "Sweet mango flavor with bold pepper heat.",
    heat: "Hot",
    heatLevel: 3,
    tags: ["Wings", "Burgers", "BBQ", "Eggs"],
    tone: "mango",
    image: "/images/spicy-mike/sauce-power-pepper-mango.jpg",
  },
  {
    name: "Carolina Reaper Reserve",
    description: "For serious heat seekers who still want flavor.",
    heat: "Extreme",
    heatLevel: 4,
    tags: ["Chili", "Ribs", "Marinades", "Heat bets"],
    tone: "reaper",
    image: "/images/spicy-mike/sauce-carolina-reaper-reserve.jpg",
  },
  {
    name: "Original Fire Blend",
    description: "A classic everyday hot sauce made for tacos, eggs, wings, and more.",
    heat: "Medium",
    heatLevel: 2,
    tags: ["Tacos", "Eggs", "Wings", "Sandwiches"],
    tone: "classic",
    image: "/images/spicy-mike/sauce-original-fire-blend.jpg",
  },
];

const heatLevels = [
  {
    title: "Mild Spark",
    body: "A warm lift for breakfast, bowls, and first-time tasters.",
    marker: "01",
  },
  {
    title: "Medium Flame",
    body: "Everyday heat with enough flavor to keep pouring.",
    marker: "02",
  },
  {
    title: "Hot Fire",
    body: "Bold pepper character for wings, BBQ, tacos, and serious sauce fans.",
    marker: "03",
  },
  {
    title: "Extreme Reaper",
    body: "Carolina Reaper level heat, balanced for people who still want taste.",
    marker: "04",
  },
];

const marketCards = [
  ["Farmers Markets", "Weekend tables, tastings, and bottle pickups."],
  ["Artisan Faires", "Handmade food events with small-batch flavor drops."],
  ["Pop-Up Events", "Local appearances when fresh batches are ready."],
  ["Local Collaborations", "Sauces for cooks, vendors, caterers, and events."],
];

const values = [
  ["Flavor First", "Heat should build the bite, not bury the meal."],
  ["Small-Batch Quality", "Made in focused runs so each bottle feels personal."],
  ["Made for the Community", "Built for market tables, local kitchens, and loyal sauce fans."],
];

const pairings = [
  "Tacos",
  "Wings",
  "Eggs",
  "Burgers",
  "BBQ",
  "Grilled Cheese",
  "Pizza",
  "Marinades",
];

const socialCards = [
  [
    "Fresh batch",
    "Sauce bottles cooling after a small-batch run.",
    "/images/spicy-mike/instagram-fresh-batch.jpg",
  ],
  [
    "Market day",
    "Red tablecloth, bottle lineup, and local tastings.",
    "/images/spicy-mike/instagram-market-day.jpg",
  ],
  [
    "New flavor drop",
    "Tropical heat with mango, pineapple, and pepper notes.",
    "/images/spicy-mike/instagram-new-flavor.jpg",
  ],
  [
    "Behind the bottle",
    "Peppers, labels, caps, and sauce-maker details.",
    "/images/spicy-mike/instagram-behind-the-bottle.jpg",
  ],
];

function HeatMeter({ level }) {
  return (
    <div className="heat-meter" aria-label={`${level} out of 4 heat level`}>
      {[1, 2, 3, 4].map((dot) => (
        <span key={dot} className={dot <= level ? "is-hot" : ""} />
      ))}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand-lockup" href="#top" onClick={closeMenu} aria-label="Spicy Mike's home">
        <img
          className="header-logo"
          src="/images/spicy-mikes-logo.png"
          alt="Spicy Mike's logo"
        />
        <span>
          <strong>Spicy Mike's</strong>
        </span>
      </a>

      <nav id="site-nav" className={menuOpen ? "nav-links is-open" : "nav-links"}>
        {navItems.map(([label, href]) => (
          <a key={label} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function HeroShowcase() {
  return (
    <div className="hero-showcase">
      <img
        src="/images/spicy-mike/hero-hot-sauce-lineup.jpg"
        alt="Premium hot sauce bottle lineup on a rustic table"
      />
      <div className="image-scrim" aria-hidden="true" />
    </div>
  );
}

function SauceCard({ sauce }) {
  return (
    <article className={`sauce-card ${sauce.tone}`}>
      <div className="sauce-visual">
        <img src={sauce.image} alt={`${sauce.name} bottle product photo`} />
        <span className="sauce-photo-label">{sauce.heat}</span>
      </div>
      <div className="sauce-card-body">
        <div className="card-kicker">{sauce.heat}</div>
        <h3>{sauce.name}</h3>
        <p>{sauce.description}</p>
        <div className="heat-row">
          <span>Heat</span>
          <HeatMeter level={sauce.heatLevel} />
        </div>
        <div className="tag-row">
          {sauce.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <a href="#contact" className="card-button">
        Ask About This Sauce
      </a>
    </article>
  );
}

function App() {
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormMessage("Demo only - connect this form when the website goes live.");
  };

  return (
    <div className="site-shell" id="top">
      <Header />

      <main>
        <section className="hero-section">
          <div className="section-inner hero-grid">
            <div className="hero-copy">
              <h1>Small-Batch Hot Sauce With Real Heat & Real Flavor</h1>
              <p>
                Handcrafted hot sauces made for farmers markets, food lovers, and anyone
                who believes spice should taste as good as it burns.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#sauces">
                  View Sauces
                </a>
                <a className="button button-secondary" href="#markets">
                  Find Us at Markets
                </a>
              </div>
            </div>
            <HeroShowcase />
          </div>
        </section>

        <section className="section product-section" id="sauces">
          <div className="section-inner">
            <div className="section-heading">
              <h2>Bold bottles for every kind of heat seeker.</h2>
              <p>
                Tropical fruit, everyday fire, and serious pepper blends built for
                tacos, wings, eggs, BBQ, and farmers market sampling tables.
              </p>
            </div>
            <div className="sauce-grid">
              {sauces.map((sauce) => (
                <SauceCard key={sauce.name} sauce={sauce} />
              ))}
            </div>
          </div>
        </section>

        <section className="section heat-section" id="heat">
          <div className="section-inner">
            <div className="section-heading split-heading">
              <div>
                <h2>Heat levels that make sense before the first pour.</h2>
              </div>
              <p>
                From a mild spark to the Reaper end of the table, every sauce keeps
                flavor in the front seat.
              </p>
            </div>

            <div className="heat-stage">
              <div className="heat-bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="heat-card-grid">
                {heatLevels.map((item) => (
                  <article className="heat-card" key={item.title}>
                    <div className="heat-marker">{item.marker}</div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section markets-section" id="markets">
          <div className="section-inner market-grid">
            <div>
              <h2>Find Spicy Mike's at Local Markets</h2>
              <p>
                Catch us at farmers markets, artisan fairs, and local pop-ups. Follow
                Instagram for weekly table dates, fresh batches, and pickup updates.
              </p>
              <a className="button button-primary" href="https://www.instagram.com/spicymikeshotsaucellc/" target="_blank" rel="noreferrer">
                Follow @spicymikeshotsaucellc
              </a>
            </div>

            <div className="market-panel">
              <img
                src="/images/spicy-mike/market-booth.jpg"
                alt="Farmers market table with rows of hot sauce bottles"
              />
              <div className="image-scrim" aria-hidden="true" />
            </div>
          </div>

          <div className="section-inner">
            <div className="market-card-grid">
              {marketCards.map(([title, body]) => (
                <article className="market-card" key={title}>
                  <span className="market-icon" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section story-section" id="story">
          <div className="section-inner story-grid">
            <div>
              <h2>Handmade heat with a local table feel.</h2>
              <div className="story-photo">
                <img
                  src="/images/spicy-mike/peppers-ingredients.jpg"
                  alt="Fresh peppers, fruit, garlic, and hot sauce ingredients on a rustic table"
                />
              </div>
            </div>
            <div className="story-copy">
              <p>
                Spicy Mike's was built around one simple idea: heat
                should never hide the flavor. Every bottle is made to bring bold spice,
                real ingredients, and a little fire to everyday meals.
              </p>
              <div className="value-grid">
                {values.map(([title, body]) => (
                  <article className="value-card" key={title}>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section pairing-section">
          <div className="section-inner">
            <div className="section-heading">
              <h2>Made for the meals people actually eat.</h2>
            </div>
            <div className="pairing-grid">
              {pairings.map((pairing) => (
                <article className="pairing-card" key={pairing}>
                  <span className="pairing-icon" aria-hidden="true" />
                  <strong>{pairing}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section social-section">
          <div className="section-inner">
            <div className="section-heading split-heading">
              <div>
                <h2>Market updates, new drops, and sauce-maker details.</h2>
              </div>
              <a className="button button-secondary" href="https://www.instagram.com/spicymikeshotsaucellc/" target="_blank" rel="noreferrer">
                Visit Instagram
              </a>
            </div>
            <div className="social-grid">
              {socialCards.map(([label, caption, image]) => (
                <article className="social-card" key={label}>
                  <div className="social-photo">
                    <img src={image} alt={`${label} social post photo`} />
                    <span>{label}</span>
                  </div>
                  <p>{caption}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-inner contact-grid">
            <div className="contact-copy">
              <h2>Ready to Bring the Heat?</h2>
              <p>
                Ask about available flavors, market pickup, custom orders, or wholesale
                opportunities.
              </p>
              <div className="contact-list">
                <p>
                  <strong>Instagram</strong>
                  <a href="https://www.instagram.com/spicymikeshotsaucellc/" target="_blank" rel="noreferrer">
                    @spicymikeshotsaucellc
                  </a>
                </p>
                <p>
                  <strong>Pickup</strong>
                  <span>Local markets and pop-ups</span>
                </p>
                <p>
                  <strong>Orders</strong>
                  <span>Message to check availability</span>
                </p>
                <p>
                  <strong>Wholesale / Events</strong>
                  <span>Available upon request</span>
                </p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input type="text" name="name" placeholder="Your name" />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="you@example.com" />
              </label>
              <label>
                Message
                <textarea name="message" rows="5" placeholder="Which sauces are you interested in?" />
              </label>
              <button className="button button-primary" type="submit">
                Send Message
              </button>
              {formMessage && <p className="form-message">{formMessage}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>Spicy Mike's</strong>
        </div>
        <a href="https://www.instagram.com/spicymikeshotsaucellc/" target="_blank" rel="noreferrer">
          @spicymikeshotsaucellc
        </a>
        <small>Website demo concept by PixlBuilder</small>
      </footer>
    </div>
  );
}

export default App;
