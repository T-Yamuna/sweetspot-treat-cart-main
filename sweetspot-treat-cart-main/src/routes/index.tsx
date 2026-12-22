import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, CakeSlice, Clock, Cookie, Heart, Leaf, Mail, MapPin, Phone, Search, Sparkles, X } from "lucide-react";
import { z } from "zod";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { filterProducts, BAKERY_LOCATION, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/bakery";
import bakeryPhoto from "@/assets/WhatsApp Image 2026-12-14 at 1.58.00 PM.jpeg";

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.44 15.1L2 22l5.06-1.56A9.92 9.92 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .92.95-2.92-.2-.31a8.22 8.22 0 1 1 6.73 3.63Zm4.51-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.55.12-.64.8-.78.97-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24 0-.37.11-.5s.25-.29.37-.43.16-.25.25-.41.04-.31-.02-.43-.55-1.33-.76-1.82-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31 2.75 2.75 0 0 0-.86 2.05c0 1.21.88 2.38 1 2.54s1.73 2.64 4.19 3.7a14.1 14.1 0 0 0 1.4.52 3.36 3.36 0 0 0 1.54.1 2.52 2.52 0 0 0 1.65-1.17 2.05 2.05 0 0 0 .14-1.17c-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export const Route = createFileRoute("/")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () => ({ meta: [
    { title: "SweetSpot — Homemade Happiness" },
    { name: "description", content: "Fresh homemade cakes, cupcakes, brownies and cookies, baked with love to sweeten your special moments." },
    { property: "og:title", content: "SweetSpot — Homemade Happiness" },
    { property: "og:description", content: "A little slice of happiness. Discover our freshly baked boutique bakery treats." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const { q = "", category = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [info, setInfo] = useState<"About Us" | "Contact" | null>(null);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);
  const visibleProducts = filterProducts(q, category);
  const scrollMenu = () => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  return (
    <div className="storefront" data-testid={hydrated ? "storefront-ready" : "storefront"}>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" aria-label="SweetSpot home">
            <span className="brand-mark"><svg width="34" height="40" viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 25h24l-4 18H12zM9 25c-7-7 2-13 7-11-3-9 8-13 10-5 0 0 11 5 5 16M17 30l1 8m6-8-1 8"/></svg><Heart className="brand-heart" size={12} /></span>
            <span><strong>SweetSpot<span className="brand-dot">.</span></strong><small>Homemade Happiness</small></span>
          </a>
          <nav aria-label="Main navigation">
            <a className="active-link" href="#home">Home</a><a href="#menu">Our Menu</a>
            <button onClick={() => setInfo("About Us")}>About Us</button><button onClick={() => setInfo("Contact")}>Contact</button>
          </nav>
          <div className="nav-tools">
            <label className="search-box"><Search size={17} /><input aria-label="Search bakery products" placeholder="Find your sweet treat..." value={q} onChange={(event) => { void navigate({ to: ".", search: (previous) => ({ ...previous, q: event.target.value || undefined }), replace: true, resetScroll: false }); }} />{q && <button aria-label="Clear search" onClick={() => { void navigate({ to: ".", search: (previous) => ({ ...previous, q: undefined }), resetScroll: false }); }}><X size={14}/></button>}</label>
          </div>
        </div>
      </header>
      <main>
        <section id="home" className="hero">
          <img className="hero-background" src={bakeryPhoto} alt="Pastel celebration cake, cupcakes and pastries in a warm bakery" width={1200} height={630} fetchPriority="high"/>
          <div className="hero-content">
            <div className="eyebrow"><span/> WELCOME TO SWEETSPOT</div>
            <h1>Baked with Love,<br/>Served with<br/><em>Happiness.</em></h1>
            <p>Fresh homemade cakes, delicious cupcakes and delightful treats, specially made to sweeten your special moments.</p>
            <div className="hero-actions"><button className="button-primary" onClick={scrollMenu}>Explore Our Menu <ArrowRight size={17}/></button><button className="button-outline" onClick={() => setInfo("About Us")}>Our Story <Heart size={16}/></button></div>
            <div className="hero-note"><Heart size={15} /> A little homemade. A whole lot of love.</div>
          </div>
          <div className="hero-benefits"><span><Leaf size={18}/> Freshly baked</span><i/><span><Heart size={18}/> Homemade with love</span><i/><span><CakeSlice size={18}/> Happiness in every bite</span></div>
        </section>
        <section id="menu" className="menu-section">
          <div className="section-heading"><span className="section-eyebrow"><span/> THE SWEET COLLECTION <span/></span><h2>A Little Slice of Happiness</h2><p>Discover our freshly baked treats, made with love just for you.</p></div>
          <div className="category-filters" aria-label="Product categories">{["All", "Cakes", "Cupcakes", "Brownies", "Cookies"].map((name) => <button key={name} aria-pressed={category === name} className={category === name ? "selected" : ""} onClick={() => { void navigate({ to: ".", search: (previous) => ({ ...previous, category: name === "All" ? undefined : name }), resetScroll: false }); }}>{name === "All" ? <Sparkles size={15}/> : name === "Cookies" ? <Cookie size={15}/> : <CakeSlice size={15}/>} {name}</button>)}</div>
          <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className="product-photo"><img src={product.image} alt={product.name} width={512} height={512} loading="lazy"/>{product.id === "truffle" && <span className="product-badge"><Heart size={11}/> A fan favorite</span>}</div>
            <div className="product-content"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>₹{product.price}</strong><button type="button">View Product</button></div></div>
          </article>)}</div>
          {visibleProducts.length === 0 && <div className="empty-results"><Search size={28}/><h3>No treats found</h3><p>Try another search or category to find your little slice of happiness.</p><button className="button-outline" onClick={() => { void navigate({ to: ".", search: {}, resetScroll: false }); }}>Show all treats</button></div>}
          <div className="menu-love"><Heart size={16}/><span>Made in small batches. Made for big smiles.</span></div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand"><strong>SweetSpot<span className="brand-dot">.</span></strong><span>Homemade Happiness</span></div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#menu">Our Menu</a>
            <button type="button" onClick={() => setInfo("About Us")}>About Us</button>
            <button type="button" onClick={() => setInfo("Contact")}>Contact</button>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
          </div>
          <span className="footer-location"><MapPin size={14} /> {BAKERY_LOCATION} · Freshly baked daily</span>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
      >
        <WhatsAppIcon size={20} />
        <span>WhatsApp Enquiry</span>
      </a>
      <Dialog open={info !== null} onOpenChange={(open) => { if (!open) setInfo(null); }}>
        <DialogContent className="bakery-dialog">
          <div className="dialog-eyebrow">{info === "About Us" ? "Our Bakery Story" : "Say Hello"}</div>
          <DialogTitle className="dialog-heading">{info}</DialogTitle>
          <DialogDescription className="dialog-copy">
            {info === "About Us"
              ? `SweetSpot is a cozy home-style bakery in ${BAKERY_LOCATION} dedicated to small-batch cakes, cupcakes, fudgy brownies, and golden cookies crafted with real butter, rich cocoa, and a whole lot of love.`
              : "We'd love to hear from you! Reach out directly on WhatsApp for quick enquiries about our treats, custom bakes, and sweet celebrations."}
          </DialogDescription>
          <div className="dialog-details">
            {info === "About Us" ? (
              <>
                <div className="dialog-row"><Leaf size={17} /><div><strong>Baked Fresh Every Morning</strong><small>Small batches so every slice tastes warm and homemade.</small></div></div>
                <div className="dialog-row"><CakeSlice size={17} /><div><strong>Simple, Honest Ingredients</strong><small>Rich dark chocolate, real vanilla, and creamy frosting.</small></div></div>
                <div className="dialog-row"><Heart size={17} /><div><strong>Made for Special Moments</strong><small>From everyday cravings to birthdays and cozy gatherings.</small></div></div>
              </>
            ) : (
              <>
                <div className="dialog-row"><Clock size={17} /><div><strong>Bakery Hours</strong><small>Tuesday – Sunday · 10:00 AM – 8:00 PM</small></div></div>
                <div className="dialog-row"><MapPin size={17} /><div><strong>Location</strong><small>{BAKERY_LOCATION}</small></div></div>
                <div className="dialog-row"><Phone size={17} /><div><strong>Phone / WhatsApp</strong><small>{WHATSAPP_DISPLAY}</small></div></div>
                <div className="dialog-row"><Mail size={17} /><div><strong>Email</strong><small>hello@sweetspotbakery.example</small></div></div>
              </>
            )}
          </div>
          {info === "Contact" && (
            <a
              className="whatsapp-dialog-cta"
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} />
              <span>Chat on WhatsApp</span>
            </a>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
