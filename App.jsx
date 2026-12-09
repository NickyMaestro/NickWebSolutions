// App.jsx - Nick Web Solutions in REACT
// React = Components. Each part of site = 1 Component.

const { useState, useEffect } = React;

// 1. NAVBAR COMPONENT
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <React.Fragment>
      <nav>
        <div className="logo"><b>NICK</b> WEB SOLUTIONS<span>NYAHURURU • LAIKIPIA</span></div>
        <div className="nav-links">
          <a href="#packages">Packages</a>
          <a href="#calculator">Calculator</a>
          <a href="#work">Work</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-right">
          <button className="btn-green" onClick={() => window.open("https://wa.me/254740263610?text=Hi Nick! I want a website", "_blank")}>Get Website →</button>
          <button className="hamburger" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </nav>
      {open && (
        <div className="mobile-menu show">
          <a href="#packages" onClick={() => setOpen(false)}>Packages</a>
          <a href="#calculator" onClick={() => setOpen(false)}>Price Calculator</a>
          <a href="#work" onClick={() => setOpen(false)}>Our Work</a>
          <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}
    </React.Fragment>
  );
}

// 2. HERO COMPONENT
function Hero() {
  return (
    <div className="hero">
      <div className="hero-badge">● Trusted in Nyahururu • Laikipia • All Kenya</div>
      <h1>Websites that bring you<br /><span>customers, not just clicks.</span></h1>
      <p>Your customers search on Google &amp; WhatsApp before they buy. We build you a fast, beautiful website in 1-3 days. Pay via M-Pesa.</p>
      <div className="hero-cta">
        <a className="btn btn-primary" href="https://wa.me/254740263610?text=Hi Nick! I want a website">Order on WhatsApp</a>
        <a className="btn btn-secondary" href="#calculator">Calculate Price →</a>
      </div>
      <div className="app-card">
        <div className="app-top"><b>Why choose Nick?</b><span>✓ Verified Seller</span></div>
        <div className="app-grid">
          <div className="mini"><b>1-3 Days</b><span>Delivery Time</span></div>
          <div className="mini"><b>KES 5,000+</b><span>Starting Price</span></div>
          <div className="mini"><b>100%</b><span>Mobile Friendly</span></div>
          <div className="mini"><b>0740 263 610</b><span>Call / WhatsApp</span></div>
        </div>
      </div>
    </div>
  );
}

// 3. PACKAGES + CALCULATOR COMPONENT - This is the React magic
function PackagesAndCalculator() {
  const [selected, setSelected] = useState(12000);
  const [extras, setExtras] = useState([]);

  const packages = [
    { id: 'starter', name: 'Starter Website', price: 5000, time: '1 Day', tag: 'For Small Shops', desc: 'Salons, Boutiques, Small Shops', features: ['1-Page Website', 'WhatsApp Order Button', 'Photos, Prices & Location', 'Ready in 1 Day'] },
    { id: 'business', name: 'Business Online Shop', price: 12000, time: '2-3 Days', tag: 'Best Value', desc: 'Supermarkets, Agrovet, Phone Shops', features: ['Full Shop like LUMARKET', '20 Products + Cart', 'Pay via M-Pesa on WhatsApp', 'Admin to Add Products', 'Ready in 2-3 Days'] },
    { id: 'premium', name: 'Premium Website', price: 25000, time: '4-5 Days', tag: 'For Institutions', desc: 'Schools, Hotels, Churches', features: ['Everything in Business', 'Domain .co.ke + Logo', 'Professional Email', '1 Month Free Support'] }
  ];

  const extraOptions = [
    { name: 'Logo Design', price: 2000 },
    { name: 'Domain .co.ke (1 Year)', price: 3000 },
    { name: 'Facebook Page Setup', price: 1500 },
    { name: 'Extra 20 Products', price: 2500 }
  ];

  const toggleExtra = (item) => {
    if (extras.includes(item.name)) {
      setExtras(extras.filter(e => e !== item.name));
    } else {
      setExtras([...extras, item.name]);
    }
  };

  const extrasTotal = extraOptions.filter(o => extras.includes(o.name)).reduce((sum, o) => sum + o.price, 0);
  const total = selected + extrasTotal;
  const deposit = Math.round(total / 2);
  const selectedPkg = packages.find(p => p.price === selected);

  const orderWhatsApp = () => {
    const msg = `Hi Nick! I want ${selectedPkg.name} - KES ${total.toLocaleString()} (Deposit KES ${deposit.toLocaleString()}). Extras: ${extras.join(', ') || 'None'}. Please start!`;
    window.open("https://wa.me/254740263610?text=" + encodeURIComponent(msg), "_blank");
  };

  return (
    <React.Fragment>
      <section id="packages">
        <h2>Choose your <span>package</span></h2>
        <p className="sub">Tap a package — price updates in calculator below.</p>
        <div className="grid grid-3">
          {packages.map(pkg => (
            <article key={pkg.id} className={`card ${pkg.price === 12000 ? 'pop' : ''} ${selected === pkg.price ? 'selected' : ''}`} onClick={() => setSelected(pkg.price)}>
              <span className="tag">{pkg.tag}</span>
              <h3>{pkg.name}</h3>
              <div className="price">KES {pkg.price.toLocaleString()}</div>
              <p>{pkg.desc}</p>
              <ul>{pkg.features.map((f, i) => <li key={i}>✓ {f}</li>)}</ul>
              <b className="green">Choose {pkg.name} →</b>
            </article>
          ))}
        </div>
      </section>

      <section id="calculator">
        <h2>Instant <span>price calculator</span></h2>
        <div className="calc">
          <label>1. Choose Package</label>
          <select value={selected} onChange={(e) => setSelected(parseInt(e.target.value))}>
            {packages.map(p => <option key={p.id} value={p.price}>{p.name} - KES {p.price.toLocaleString()}</option>)}
          </select>
          <label>2. Add Extras (Optional)</label>
          <div className="extras">
            {extraOptions.map(opt => (
              <label key={opt.name} style={{display:'block', lineHeight:'2.3'}}>
                <input type="checkbox" checked={extras.includes(opt.name)} onChange={() => toggleExtra(opt)} /> {opt.name} - KES {opt.price.toLocaleString()}<br />
              </label>
            ))}
          </div>
          <div className="summary">You get: {selectedPkg.name} {extras.length > 0 ? '+ ' + extras.join(', ') : ''}. Ready in {selectedPkg.time}.</div>
          <div className="total-box">
            <span>Your Total:<br /><small>Pay 50% deposit • Deposit is non-refundable</small></span>
            <span className="right"><b>KES {total.toLocaleString()}</b><br /><small>Deposit: KES {deposit.toLocaleString()}</small></span>
          </div>
          <button className="btn btn-primary full" onClick={orderWhatsApp}>Order This Package on WhatsApp →</button>
        </div>
      </section>
    </React.Fragment>
  );
}

// 4. TESTIMONIALS COMPONENT - Loads from data.json like a real app
function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch('data.json')
      .then(res => res.json())
      .then(data => setTestimonials(data.testimonials))
      .catch(() => {
        setTestimonials([
          { t: '"Nick made our boutique website in 2 days. Now customers order on WhatsApp every day!"', n: '— Mary, Boutique Owner, Nyahururu' },
          { t: '"My Agrovet now has an online shop. Farmers order and pay with M-Pesa."', n: '— Kamau, Agrovet Owner' },
          { t: '"Professional, fast, and cheap."', n: '— Pastor John, Church' }
        ]);
      });
  }, []);

  useEffect(() => {
    if(testimonials.length === 0) return;
    const timer = setInterval(() => setIndex((index + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [index, testimonials]);

  if(testimonials.length === 0) return <div className="testi">Loading...</div>;

  return (
    <div className="testi">
      <p>{testimonials[index].t}</p>
      <small>{testimonials[index].n}</small>
      <div className="dots">
        {testimonials.map((_, i) => (
          <span key={i} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)}></span>
        ))}
      </div>
    </div>
  );
}

// 5. FAQ + CONTACT COMPONENT
function FaqAndContact() {
  const [openFaq, setOpenFaq] = useState(null);
  const [bizName, setBizName] = useState('');
  const [bizType, setBizType] = useState('');
  const [bizMsg, setBizMsg] = useState('');

  const faqs = [
    { q: 'How long does it take?', a: 'Starter 1 day, Business 2-3 days, Premium 4-5 days. We send preview before launch.' },
    { q: 'How do I pay?', a: '50% deposit via M-Pesa to start, 50% balance when you approve. Deposit is non-refundable.' },
    { q: 'Can I update products myself?', a: 'Yes! Business & Premium come with simple Admin panel. No coding needed.' },
    { q: 'Do I need to be in Nyahururu?', a: 'No. We work all over Kenya via WhatsApp.' }
  ];

  const sendForm = () => {
    if(!bizName){ alert('Please enter your Business Name'); return; }
    if(!bizType){ alert('Please choose what you sell'); return; }
    const text = `Hi Nick! My business is ${bizName} (${bizType}). ${bizMsg || 'I want a website.'} What is the price?`;
    window.open("https://wa.me/254740263610?text=" + encodeURIComponent(text), "_blank");
  };

  return (
    <React.Fragment>
      <section id="work">
        <h2>Our <span>work</span></h2>
        <div className="work-card"><div className="work-icon">🛒</div><div><h3>LUMARKET - Online Supermarket</h3><p>Full online shop with cart, 【entity-WhatsApp¦canonical_name=WhatsApp】 ordering, and M-Pesa payment. Customers order from Nyahururu &amp; Laikipia.</p><a href="https://wa.me/254740263610?text=I saw LUMARKET, I want one like it" className="green">I want one like this →</a></div></div>
        <br />
        <Testimonials />
      </section>

      <section id="faq">
        <h2>Common <span>questions</span></h2>
        {faqs.map((f, i) => (
          <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
            <div className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>{f.q} <span>+</span></div>
            {openFaq === i && <div className="faq-a" style={{display:'block'}}>{f.a}</div>}
          </div>
        ))}
      </section>

      <section id="contact">
        <h2>Start your <span>website today</span></h2>
        <div className="form">
          <input value={bizName} onChange={e => setBizName(e.target.value)} placeholder="Your Business Name (e.g. Mama Njoroge Boutique)" />
          <select value={bizType} onChange={e => setBizType(e.target.value)}>
            <option value="">What do you sell? (Choose one)</option>
            <option>Boutique / Clothes</option><option>Phone Shop</option><option>Salon / Barbershop</option><option>Hotel / Restaurant</option><option>Agrovet / Hardware</option><option>School / Church</option><option>Other</option>
          </select>
          <textarea value={bizMsg} onChange={e => setBizMsg(e.target.value)} rows="3" placeholder="Tell us what you want on your website..."></textarea>
          <button className="btn btn-primary full" onClick={sendForm}>Send to Nick on WhatsApp →</button>
          <p className="form-note">Reply within 1 hour - 8am to 9pm</p>
        </div>
      </section>
    </React.Fragment>
  );
}

// MAIN APP - Puts all components together
function App() {
  return (
    <React.Fragment>
      <Navbar />
      <main>
        <Hero />
        <PackagesAndCalculator />
        <FaqAndContact />
      </main>
      <footer><b>NICK WEB SOLUTIONS</b><br />Nyahururu, Laikipia, Kenya | 📞 0740 263 610<br />Websites • Online Shops • Logos • Domains<br />© 2026 Nick Web Solutions. Made with ❤️ in Nyahururu.</footer>
      <a className="wa-float" href="https://wa.me/254740263610?text=Hi%20Nick%20Web%20Solutions!">💬 WhatsApp Us</a>
    </React.Fragment>
  );
}

// RENDER TO PAGE
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);