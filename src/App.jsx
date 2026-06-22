import { useState, useEffect, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const CATEGORIES = ["Tous", "Roman", "Science-Fiction", "Histoire", "Biographie", "Jeunesse", "Philosophie", "Art & Design"];

const BOOKS = [
  { id: 1, title: "Les Misérables", author: "Victor Hugo", category: "Roman", price: 18.90, oldPrice: 24.00, rating: 4.9, reviews: 3841, badge: "Bestseller", color: "#8B2635", pages: 1500, year: 1862, popular: true, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1411852091i/24280.jpg", description: "Chef-d'œuvre de Victor Hugo, ce roman explore les thèmes de la justice, de la rédemption et de la misère humaine dans la France du XIXe siècle. À travers le destin de Jean Valjean, l'auteur dresse un tableau saisissant de la société de son époque." },
  { id: 2, title: "Dune", author: "Frank Herbert", category: "Science-Fiction", price: 14.50, oldPrice: null, rating: 4.8, reviews: 2917, badge: "Top Vente", color: "#C9A84C", pages: 896, year: 1965, popular: true, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg", description: "Sur la planète désertique Arrakis, seule source de l'Épice la plus précieuse de l'univers, Paul Atréides va découvrir son destin. Un roman de science-fiction incontournable, riche en politique, écologie et mystique." },
  { id: 3, title: "Sapiens", author: "Yuval Noah Harari", category: "Histoire", price: 22.00, oldPrice: 28.00, rating: 4.7, reviews: 5203, badge: "Populaire", color: "#2D6A4F", pages: 512, year: 2011, popular: true, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg", description: "Une brève histoire de l'humanité qui retrace l'évolution de notre espèce depuis les premiers hommes jusqu'à l'ère numérique. Un voyage fascinant à travers l'histoire, la biologie et l'économie." },
  { id: 4, title: "Steve Jobs", author: "Walter Isaacson", category: "Biographie", price: 19.90, oldPrice: null, rating: 4.6, reviews: 4120, badge: null, color: "#4A4A5A", pages: 656, year: 2011, popular: true, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1511288482i/11084145.jpg", description: "La biographie officielle et définitive de Steve Jobs, co-fondateur d'Apple, racontée à travers de nombreuses interviews exclusives. Portrait d'un génie visionnaire et perfectionniste qui a changé le monde." },
  { id: 5, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", category: "Jeunesse", price: 9.90, oldPrice: 12.00, rating: 4.9, reviews: 8921, badge: "Classique", color: "#1D4E89", pages: 96, year: 1943, popular: true, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1367545443i/157993.jpg", description: "Un pilote échoué dans le désert rencontre un mystérieux petit garçon venu d'une autre planète. Une fable poétique sur l'amitié, l'amour et le sens de la vie, lue par des millions de lecteurs à travers le monde." },
  { id: 6, title: "L'Étranger", author: "Albert Camus", category: "Philosophie", price: 8.50, oldPrice: null, rating: 4.7, reviews: 2654, badge: null, color: "#7B4F20", pages: 184, year: 1942, popular: false, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1590930002i/49552.jpg", description: "Meursault, un homme indifférent au monde qui l'entoure, commet un crime et se retrouve confronté à l'absurdité de l'existence. Un roman philosophique majeur de la littérature française du XXe siècle." },
  { id: 7, title: "Fondation", author: "Isaac Asimov", category: "Science-Fiction", price: 12.90, oldPrice: 16.00, rating: 4.8, reviews: 1876, badge: "Nouveau", color: "#2C3E6B", pages: 320, year: 1951, popular: true, isNew: true, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1417900846i/29579.jpg", description: "L'Empire Galactique est en déclin. Hari Seldon, mathématicien de génie, a prédit sa chute et préparé un plan pour réduire la période d'obscurité à venir. Le début d'une saga épique intemporelle." },
  { id: 8, title: "Madame Bovary", author: "Gustave Flaubert", category: "Roman", price: 7.90, oldPrice: null, rating: 4.5, reviews: 1432, badge: null, color: "#6B2D6B", pages: 418, year: 1857, popular: false, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1709131894i/2175.jpg", description: "Emma Bovary, épouse d'un médecin de campagne, rêve d'une vie romanesque et passionnée. Sa quête d'idéal la mènera à la ruine. Un chef-d'œuvre du réalisme français, scandale de son époque." },
  { id: 9, title: "Design Graphique Mondial", author: "Steven Heller", category: "Art & Design", price: 45.00, oldPrice: 58.00, rating: 4.6, reviews: 789, badge: "Premium", color: "#E55B4D", pages: 320, year: 2022, popular: false, isNew: true, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348369390i/215169.jpg", description: "Un panorama complet du design graphique à travers le monde, des affiches Art Nouveau aux interfaces numériques contemporaines. Un ouvrage de référence richement illustré pour tous les passionnés de design." },
  { id: 10, title: "Le Seigneur des Anneaux", author: "J.R.R. Tolkien", category: "Roman", price: 32.00, oldPrice: 40.00, rating: 4.9, reviews: 7234, badge: "Légendaire", color: "#4A7C59", pages: 1200, year: 1954, popular: true, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1566425108i/33.jpg", description: "Frodon Sacquet doit détruire l'Anneau Unique avant que le Seigneur des Ténèbres ne s'en empare. Une épopée fantastique monumentale qui a donné naissance au genre de la fantasy moderne." },
  { id: 11, title: "1984", author: "George Orwell", category: "Science-Fiction", price: 10.50, oldPrice: null, rating: 4.8, reviews: 6102, badge: "Incontournable", color: "#2C2C2C", pages: 328, year: 1949, popular: true, isNew: false, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1657781256i/61439040.jpg", description: "Dans un futur totalitaire, Winston Smith travaille pour le Parti qui réécrlt l'histoire. Sa rébellion secrète contre Big Brother va l'entraîner dans une aventure dangereuse. Un roman prophétique d'une actualité bouleversante." },
  { id: 12, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Philosophie", price: 17.90, oldPrice: 22.00, rating: 4.7, reviews: 3298, badge: "Nobel", color: "#1A5276", pages: 499, year: 2011, popular: true, isNew: true, cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1317793965i/11468377.jpg", description: "Le prix Nobel d'économie Daniel Kahneman explore les deux systèmes de pensée qui guident nos décisions : le système rapide, intuitif et émotionnel, et le système lent, logique et délibératif. Un livre qui change la façon dont on se perçoit." },
];

const SORT_OPTIONS = [
  { value: "popular", label: "Popularité" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
  { value: "rating", label: "Mieux notés" },
  { value: "newest", label: "Plus récents" },
];

// ─── UTILS ───────────────────────────────────────────────────────────────────

function discount(book) {
  if (!book.oldPrice) return 0;
  return Math.round((1 - book.price / book.oldPrice) * 100);
}

// ─── STAR RATING ─────────────────────────────────────────────────────────────

function StarRating({ rating, size = 12 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width={size} height={size} viewBox="0 0 12 12" fill={s <= Math.round(rating) ? "#C9A84C" : "#ddd"}>
          <path d="M6 1l1.5 3 3.3.5-2.4 2.3.6 3.2L6 8.5 3 10.1l.6-3.3L1.2 4.5l3.3-.5z" />
        </svg>
      ))}
      <span style={{ fontSize: size - 1 + "px", color: "#888", marginLeft: "4px" }}>{rating}</span>
    </div>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────────────────

function ToastContainer({ toasts }) {
  return (
    <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 9999, display: "flex", flexDirection: "column", gap: "10px" }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: t.type === "success" ? "#2D6A4F" : t.type === "wish" ? "#8B2635" : "#0D0D0D",
          color: "#fff", padding: "12px 20px", borderRadius: "10px", fontSize: "14px",
          fontFamily: "Inter, sans-serif", fontWeight: "600", boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          animation: "slideInRight 0.3s ease", display: "flex", alignItems: "center", gap: "10px",
          minWidth: "220px",
        }}>
          <span>{t.icon}</span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

// ─── BOOK CARD ───────────────────────────────────────────────────────────────

function BookCard({ book, view, onAddToCart, onWishlist, wishlist, onOpenDetail }) {
  const [hover, setHover] = useState(false);
  const [added, setAdded] = useState(false);
  const isWished = wishlist.includes(book.id);

  function handleAdd(e) {
    e.stopPropagation();
    onAddToCart(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleWish(e) {
    e.stopPropagation();
    onWishlist(book.id);
  }

  if (view === "list") {
    return (
      <div
        onClick={() => onOpenDetail(book)}
        style={{
          display: "flex", gap: "20px", background: "#fff", borderRadius: "12px",
          padding: "20px", boxShadow: hover ? "0 8px 32px rgba(0,0,0,0.12)" : "0 2px 12px rgba(0,0,0,0.06)",
          transition: "all 0.3s", cursor: "pointer", marginBottom: "14px",
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div style={{ width: "80px", height: "110px", borderRadius: "6px", overflow: "hidden", flexShrink: 0, boxShadow: "4px 4px 16px rgba(0,0,0,0.2)" }}>
          <img src={book.cover} alt={book.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px" }}>
            <div>
              {book.badge && <span style={{ fontSize: "10px", fontFamily: "Courier Prime, monospace", background: book.color, color: "#fff", padding: "2px 8px", borderRadius: "20px", marginBottom: "6px", display: "inline-block" }}>{book.badge}</span>}
              <h3 style={{ margin: "4px 0 2px", fontSize: "17px", fontFamily: "Playfair Display, serif", color: "#0D0D0D", fontWeight: "700" }}>{book.title}</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "#888" }}>par {book.author}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "22px", fontWeight: "800", color: "#0D0D0D", fontFamily: "Playfair Display, serif" }}>{book.price.toFixed(2)} €</div>
              {book.oldPrice && <div style={{ fontSize: "13px", color: "#bbb", textDecoration: "line-through" }}>{book.oldPrice.toFixed(2)} €</div>}
            </div>
          </div>
          <div style={{ marginTop: "10px", display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <StarRating rating={book.rating} />
            <span style={{ fontSize: "12px", color: "#aaa" }}>{book.reviews.toLocaleString()} avis</span>
            <span style={{ fontSize: "11px", background: "#F5F0E8", color: "#4A4A5A", padding: "2px 10px", borderRadius: "20px" }}>{book.category}</span>
            <span style={{ fontSize: "11px", color: "#aaa" }}>{book.pages} pages</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignSelf: "center" }}>
          <button onClick={handleAdd} style={{
            padding: "10px 22px", background: added ? "#2D6A4F" : "#0D0D0D",
            color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px",
            fontWeight: "600", transition: "all 0.2s", whiteSpace: "nowrap",
          }}>{added ? "✓ Ajouté" : "Ajouter"}</button>
          <button onClick={handleWish} style={{
            padding: "8px", background: isWished ? "#8B2635" : "#F5F0E8",
            color: isWished ? "#fff" : "#888", border: "none", borderRadius: "8px",
            cursor: "pointer", fontSize: "16px", transition: "all 0.2s",
          }}>{isWished ? "♥" : "♡"}</button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onOpenDetail(book)}
      style={{
        background: "#fff", borderRadius: "14px", overflow: "hidden",
        boxShadow: hover ? "0 16px 48px rgba(0,0,0,0.16)" : "0 2px 16px rgba(0,0,0,0.07)",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)", cursor: "pointer",
        transform: hover ? "translateY(-6px)" : "none", position: "relative",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {book.badge && (
        <div style={{
          position: "absolute", top: "12px", left: "12px", zIndex: 2,
          background: book.color, color: "#fff", fontSize: "10px",
          fontFamily: "Courier Prime, monospace", padding: "3px 10px", borderRadius: "20px",
          letterSpacing: "0.5px", fontWeight: "700",
        }}>{book.badge}</div>
      )}
      {book.oldPrice && (
        <div style={{
          position: "absolute", top: "12px", right: "44px", zIndex: 2,
          background: "#8B2635", color: "#fff", fontSize: "10px",
          padding: "3px 8px", borderRadius: "6px", fontWeight: "700",
        }}>-{discount(book)}%</div>
      )}
      {/* Wishlist btn */}
      <button onClick={handleWish} style={{
        position: "absolute", top: "10px", right: "10px", zIndex: 3,
        background: isWished ? "#8B2635" : "rgba(255,255,255,0.9)",
        color: isWished ? "#fff" : "#888", border: "none", borderRadius: "50%",
        width: "32px", height: "32px", cursor: "pointer", fontSize: "16px",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)", transition: "all 0.2s",
      }}>{isWished ? "♥" : "♡"}</button>

      <div style={{ height: "220px", overflow: "hidden", position: "relative", background: book.color + "33" }}>
        <img src={book.cover} alt={book.title} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transform: hover ? "scale(1.05)" : "scale(1)", transition: "transform 0.4s",
        }} onError={e => { e.target.style.opacity = "0.3"; }} />
        <div style={{
          position: "absolute", inset: 0,
          background: hover ? "rgba(13,13,13,0.45)" : "rgba(13,13,13,0)",
          transition: "background 0.3s", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {hover && (
            <button onClick={handleAdd} style={{
              padding: "12px 28px", background: added ? "#2D6A4F" : "#C9A84C",
              color: "#0D0D0D", border: "none", borderRadius: "8px", cursor: "pointer",
              fontSize: "14px", fontWeight: "700",
              boxShadow: "0 4px 20px rgba(201,168,76,0.5)", transition: "all 0.2s",
            }}>{added ? "✓ Ajouté !" : "+ Panier"}</button>
          )}
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        <p style={{ margin: "0 0 4px", fontSize: "11px", color: "#C9A84C", fontFamily: "Courier Prime, monospace", textTransform: "uppercase", letterSpacing: "1px" }}>{book.category}</p>
        <h3 style={{ margin: "0 0 4px", fontSize: "16px", fontFamily: "Playfair Display, serif", color: "#0D0D0D", fontWeight: "700", lineHeight: "1.3", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{book.title}</h3>
        <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#888" }}>{book.author}</p>
        <StarRating rating={book.rating} />
        <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#bbb" }}>{book.reviews.toLocaleString()} avis</p>
        <div style={{ marginTop: "12px", display: "flex", alignItems: "baseline", gap: "8px" }}>
          <span style={{ fontSize: "20px", fontWeight: "800", color: "#0D0D0D", fontFamily: "Playfair Display, serif" }}>{book.price.toFixed(2)} €</span>
          {book.oldPrice && <span style={{ fontSize: "13px", color: "#bbb", textDecoration: "line-through" }}>{book.oldPrice.toFixed(2)} €</span>}
        </div>
      </div>
    </div>
  );
}

// ─── BOOK DETAIL MODAL ───────────────────────────────────────────────────────

function BookDetailModal({ book, onClose, onAddToCart, onWishlist, wishlist }) {
  const [qty, setQty] = useState(1);
  const isWished = wishlist.includes(book.id);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  function handleAdd() {
    for (let i = 0; i < qty; i++) onAddToCart(book);
    onClose();
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }} />
      <div style={{
        position: "relative", background: "#fff", borderRadius: "20px", overflow: "hidden",
        width: "min(760px, 100%)", maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 40px 80px rgba(0,0,0,0.4)", animation: "fadeUp 0.3s ease",
      }}>
        <button onClick={onClose} style={{ position: "absolute", top: "16px", right: "16px", zIndex: 10, background: "rgba(0,0,0,0.1)", border: "none", borderRadius: "50%", width: "36px", height: "36px", cursor: "pointer", fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center", color: "#333" }}>×</button>

        <div style={{ display: "flex", gap: "0", flexWrap: "wrap" }}>
          {/* Cover */}
          <div style={{ width: "min(280px, 100%)", background: book.color + "22", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 32px", flexShrink: 0 }}>
            <img src={book.cover} alt={book.title} style={{ width: "180px", borderRadius: "8px", boxShadow: "12px 16px 40px rgba(0,0,0,0.35)" }} />
          </div>

          {/* Info */}
          <div style={{ flex: 1, padding: "36px 32px", minWidth: "260px" }}>
            {book.badge && <span style={{ fontSize: "11px", background: book.color, color: "#fff", padding: "3px 12px", borderRadius: "20px", fontFamily: "Courier Prime, monospace", fontWeight: "700" }}>{book.badge}</span>}
            <h2 style={{ margin: "12px 0 6px", fontFamily: "Playfair Display, serif", fontSize: "26px", fontWeight: "900", color: "#0D0D0D", lineHeight: 1.2 }}>{book.title}</h2>
            <p style={{ margin: "0 0 4px", fontSize: "15px", color: "#888" }}>par <strong style={{ color: "#555" }}>{book.author}</strong></p>
            <p style={{ margin: "0 0 16px", fontSize: "12px", color: "#C9A84C", fontFamily: "Courier Prime, monospace", textTransform: "uppercase", letterSpacing: "1px" }}>{book.category}</p>

            <StarRating rating={book.rating} size={15} />
            <p style={{ margin: "4px 0 20px", fontSize: "12px", color: "#bbb" }}>{book.reviews.toLocaleString()} avis</p>

            <p style={{ margin: "0 0 24px", fontSize: "14px", color: "#555", lineHeight: 1.7 }}>{book.description}</p>

            <div style={{ display: "flex", gap: "20px", marginBottom: "24px", flexWrap: "wrap" }}>
              {[["📄 Pages", book.pages], ["📅 Année", book.year]].map(([label, val]) => (
                <div key={label} style={{ background: "#F5F0E8", borderRadius: "10px", padding: "10px 16px", textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#aaa", marginBottom: "2px" }}>{label}</div>
                  <div style={{ fontSize: "16px", fontWeight: "700", color: "#0D0D0D" }}>{val}</div>
                </div>
              ))}
            </div>

            {/* Price & Add */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <span style={{ fontSize: "30px", fontWeight: "900", fontFamily: "Playfair Display, serif", color: "#0D0D0D" }}>{book.price.toFixed(2)} €</span>
              {book.oldPrice && (
                <>
                  <span style={{ fontSize: "16px", color: "#bbb", textDecoration: "line-through" }}>{book.oldPrice.toFixed(2)} €</span>
                  <span style={{ background: "#8B2635", color: "#fff", borderRadius: "6px", fontSize: "12px", fontWeight: "700", padding: "3px 8px" }}>-{discount(book)}%</span>
                </>
              )}
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
              {/* Qty */}
              <div style={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden" }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: "36px", height: "40px", background: "#F5F0E8", border: "none", cursor: "pointer", fontSize: "18px", color: "#555" }}>−</button>
                <span style={{ width: "40px", textAlign: "center", fontWeight: "700", fontSize: "16px" }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ width: "36px", height: "40px", background: "#F5F0E8", border: "none", cursor: "pointer", fontSize: "18px", color: "#555" }}>+</button>
              </div>
              <button onClick={handleAdd} style={{
                flex: 1, padding: "12px 24px", background: "#0D0D0D", color: "#fff",
                border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "700",
                minWidth: "160px",
              }}>Ajouter au panier →</button>
              <button onClick={() => onWishlist(book.id)} style={{
                padding: "12px 14px", background: isWished ? "#8B2635" : "#F5F0E8",
                color: isWished ? "#fff" : "#888", border: "none", borderRadius: "8px",
                cursor: "pointer", fontSize: "18px", transition: "all 0.2s",
              }}>{isWished ? "♥" : "♡"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CART DRAWER ─────────────────────────────────────────────────────────────

function CartDrawer({ items, onClose, onRemove, onUpdateQty, onCheckout }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const freeShipping = total >= 25;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} />
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: "min(440px, 100vw)",
        background: "#fff", padding: "32px 24px", overflowY: "auto",
        boxShadow: "-8px 0 40px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
          <h2 style={{ margin: 0, fontFamily: "Playfair Display, serif", fontSize: "24px" }}>Mon Panier</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "24px", cursor: "pointer", color: "#888" }}>×</button>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#bbb" }}>
            <div style={{ fontSize: "56px", marginBottom: "16px" }}>📚</div>
            <p style={{ fontFamily: "Playfair Display, serif", fontSize: "18px", color: "#888" }}>Votre panier est vide</p>
            <button onClick={onClose} style={{ marginTop: "16px", padding: "12px 28px", background: "#C9A84C", color: "#0D0D0D", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "700", fontSize: "14px" }}>Explorer le catalogue →</button>
          </div>
        ) : (
          <>
            {/* Livraison gratuite progress */}
            {!freeShipping && (
              <div style={{ background: "#F5F0E8", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px" }}>
                <p style={{ margin: "0 0 8px", fontSize: "13px", color: "#555", fontWeight: "600" }}>
                  Plus que <strong style={{ color: "#8B2635" }}>{(25 - total).toFixed(2)} €</strong> pour la livraison gratuite 🚚
                </p>
                <div style={{ background: "#ddd", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
                  <div style={{ width: `${Math.min(100, (total / 25) * 100)}%`, background: "#C9A84C", height: "100%", transition: "width 0.4s ease", borderRadius: "4px" }} />
                </div>
              </div>
            )}
            {freeShipping && (
              <div style={{ background: "#E8F5E9", borderRadius: "10px", padding: "10px 16px", marginBottom: "20px", color: "#2D6A4F", fontSize: "13px", fontWeight: "700" }}>
                ✓ Livraison gratuite incluse !
              </div>
            )}

            <div style={{ flex: 1 }}>
              {items.map(item => (
                <div key={item.id} style={{ display: "flex", gap: "14px", marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid #F5F0E8" }}>
                  <img src={item.cover} alt={item.title} style={{ width: "60px", height: "84px", objectFit: "cover", borderRadius: "6px", boxShadow: "2px 4px 12px rgba(0,0,0,0.15)", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: "0 0 2px", fontFamily: "Playfair Display, serif", fontSize: "15px", fontWeight: "700", color: "#0D0D0D" }}>{item.title}</p>
                    <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#888" }}>{item.author}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      {/* Qty controls */}
                      <div style={{ display: "flex", alignItems: "center", border: "1px solid #eee", borderRadius: "6px", overflow: "hidden" }}>
                        <button onClick={() => onUpdateQty(item.id, item.qty - 1)} style={{ width: "28px", height: "28px", background: "#F5F0E8", border: "none", cursor: "pointer", fontSize: "16px", color: "#555" }}>−</button>
                        <span style={{ width: "32px", textAlign: "center", fontWeight: "700", fontSize: "14px" }}>{item.qty}</span>
                        <button onClick={() => onUpdateQty(item.id, item.qty + 1)} style={{ width: "28px", height: "28px", background: "#F5F0E8", border: "none", cursor: "pointer", fontSize: "16px", color: "#555" }}>+</button>
                      </div>
                      <span style={{ fontSize: "16px", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>{(item.price * item.qty).toFixed(2)} €</span>
                      <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", color: "#bbb", cursor: "pointer", fontSize: "18px", lineHeight: 1 }}>🗑</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "2px solid #0D0D0D", paddingTop: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontSize: "14px", color: "#888" }}>Sous-total</span>
                <span style={{ fontSize: "14px", fontWeight: "600" }}>{total.toFixed(2)} €</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <span style={{ fontSize: "14px", color: "#888" }}>Livraison</span>
                <span style={{ fontSize: "14px", fontWeight: "600", color: freeShipping ? "#2D6A4F" : "#0D0D0D" }}>{freeShipping ? "Gratuite" : "4.90 €"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <span style={{ fontFamily: "Playfair Display, serif", fontSize: "20px", fontWeight: "700" }}>Total</span>
                <span style={{ fontFamily: "Playfair Display, serif", fontSize: "24px", fontWeight: "800" }}>{(total + (freeShipping ? 0 : 4.90)).toFixed(2)} €</span>
              </div>
              <button onClick={onCheckout} style={{
                width: "100%", padding: "16px", background: "#C9A84C", color: "#0D0D0D",
                border: "none", borderRadius: "10px", fontSize: "16px", fontWeight: "700", cursor: "pointer", marginBottom: "10px",
              }}>Commander →</button>
              <button onClick={onClose} style={{ width: "100%", padding: "12px", background: "none", color: "#888", border: "1px solid #ddd", borderRadius: "10px", fontSize: "14px", cursor: "pointer" }}>Continuer mes achats</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── WISHLIST PAGE ────────────────────────────────────────────────────────────

function WishlistPage({ wishlist, onClose, onAddToCart, onWishlist, onOpenDetail }) {
  const books = BOOKS.filter(b => wishlist.includes(b.id));
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1500, background: "#FAF8F5", overflowY: "auto" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "36px" }}>
          <button onClick={onClose} style={{ background: "none", border: "1px solid #ddd", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "14px", color: "#555", fontWeight: "600" }}>← Retour</button>
          <h2 style={{ margin: 0, fontFamily: "Playfair Display, serif", fontSize: "28px", fontWeight: "900" }}>Ma Liste de Souhaits ♥</h2>
          <span style={{ fontSize: "14px", color: "#888" }}>{books.length} livre{books.length !== 1 ? "s" : ""}</span>
        </div>
        {books.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#bbb" }}>
            <div style={{ fontSize: "56px", marginBottom: "16px" }}>♡</div>
            <p style={{ fontFamily: "Playfair Display, serif", fontSize: "20px", color: "#888" }}>Votre liste de souhaits est vide</p>
            <p style={{ fontSize: "14px", color: "#aaa" }}>Cliquez sur ♡ sur un livre pour l'ajouter ici</p>
            <button onClick={onClose} style={{ marginTop: "20px", padding: "12px 28px", background: "#0D0D0D", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "700", fontSize: "14px" }}>Explorer le catalogue</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
            {books.map(b => (
              <BookCard key={b.id} book={b} view="grid" onAddToCart={onAddToCart} onWishlist={onWishlist} wishlist={wishlist} onOpenDetail={onOpenDetail} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────

function CheckoutPage({ cart, onClose, onOrderComplete }) {
  const [step, setStep] = useState(1); // 1=infos, 2=livraison, 3=paiement, 4=confirmation
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", zip: "", card: "", expiry: "", cvv: "" });
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const freeShipping = total >= 25;
  const finalTotal = total + (freeShipping ? 0 : 4.90);

  function handleField(k, v) { setForm(f => ({ ...f, [k]: v })); }

  function handleOrder() {
    setStep(4);
    setTimeout(() => { onOrderComplete(); onClose(); }, 3000);
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1500, background: "#FAF8F5", overflowY: "auto" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "36px" }}>
          {step < 4 && <button onClick={onClose} style={{ background: "none", border: "1px solid #ddd", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "14px", color: "#555", fontWeight: "600" }}>✕ Annuler</button>}
          <h2 style={{ margin: 0, fontFamily: "Playfair Display, serif", fontSize: "28px", fontWeight: "900" }}>
            {step === 4 ? "Commande confirmée ! 🎉" : "Commander"}
          </h2>
        </div>

        {step < 4 && (
          <div style={{ display: "flex", gap: "8px", marginBottom: "32px" }}>
            {["Informations", "Livraison", "Paiement"].map((s, i) => (
              <div key={s} style={{ flex: 1, textAlign: "center" }}>
                <div style={{
                  height: "4px", borderRadius: "2px", marginBottom: "6px",
                  background: step >= i + 1 ? "#C9A84C" : "#ddd", transition: "background 0.3s",
                }} />
                <span style={{ fontSize: "11px", color: step >= i + 1 ? "#C9A84C" : "#aaa", fontWeight: step === i + 1 ? "700" : "400", fontFamily: "Courier Prime, monospace", textTransform: "uppercase", letterSpacing: "1px" }}>{s}</span>
              </div>
            ))}
          </div>
        )}

        {step === 4 ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: "72px", marginBottom: "24px" }}>📦</div>
            <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: "28px", margin: "0 0 12px" }}>Merci pour votre commande !</h3>
            <p style={{ color: "#888", fontSize: "15px", marginBottom: "8px" }}>Un email de confirmation a été envoyé à <strong>{form.email || "votre adresse"}</strong>.</p>
            <p style={{ color: "#aaa", fontSize: "13px" }}>Vous serez redirigé dans un instant…</p>
            <div style={{ marginTop: "32px", width: "60px", height: "4px", background: "#C9A84C", borderRadius: "2px", margin: "32px auto 0", animation: "progressBar 3s linear forwards" }} />
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "32px", alignItems: "start" }}>
            <div style={{ background: "#fff", borderRadius: "16px", padding: "28px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
              {step === 1 && (
                <div>
                  <h3 style={{ margin: "0 0 20px", fontFamily: "Playfair Display, serif", fontSize: "20px" }}>Vos informations</h3>
                  {[["Nom complet", "name", "text", "Jean Dupont"], ["Email", "email", "email", "jean@exemple.fr"]].map(([label, key, type, ph]) => (
                    <div key={key} style={{ marginBottom: "16px" }}>
                      <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px", fontFamily: "Courier Prime, monospace", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</label>
                      <input value={form[key]} onChange={e => handleField(key, e.target.value)} type={type} placeholder={ph} style={{ width: "100%", padding: "12px 14px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "14px", fontFamily: "Inter, sans-serif", outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <button onClick={() => setStep(2)} style={{ width: "100%", padding: "14px", background: "#0D0D0D", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "700", cursor: "pointer", marginTop: "8px" }}>Continuer →</button>
                </div>
              )}
              {step === 2 && (
                <div>
                  <h3 style={{ margin: "0 0 20px", fontFamily: "Playfair Display, serif", fontSize: "20px" }}>Adresse de livraison</h3>
                  {[["Adresse", "address", "12 rue de la Paix"], ["Ville", "city", "Paris"], ["Code postal", "zip", "75001"]].map(([label, key, ph]) => (
                    <div key={key} style={{ marginBottom: "16px" }}>
                      <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px", fontFamily: "Courier Prime, monospace", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</label>
                      <input value={form[key]} onChange={e => handleField(key, e.target.value)} placeholder={ph} style={{ width: "100%", padding: "12px 14px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                    <button onClick={() => setStep(1)} style={{ flex: 1, padding: "14px", background: "#F5F0E8", color: "#555", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>← Retour</button>
                    <button onClick={() => setStep(3)} style={{ flex: 2, padding: "14px", background: "#0D0D0D", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}>Continuer →</button>
                  </div>
                </div>
              )}
              {step === 3 && (
                <div>
                  <h3 style={{ margin: "0 0 20px", fontFamily: "Playfair Display, serif", fontSize: "20px" }}>Paiement sécurisé</h3>
                  <div style={{ background: "#F5F0E8", borderRadius: "8px", padding: "12px 16px", marginBottom: "20px", fontSize: "13px", color: "#888", display: "flex", alignItems: "center", gap: "8px" }}>
                    🔒 Simulation de paiement — aucune donnée réelle n'est envoyée
                  </div>
                  {[["Numéro de carte", "card", "1234 5678 9012 3456"], ["Date d'expiration", "expiry", "MM/AA"], ["CVV", "cvv", "123"]].map(([label, key, ph]) => (
                    <div key={key} style={{ marginBottom: "16px" }}>
                      <label style={{ display: "block", fontSize: "12px", color: "#888", marginBottom: "6px", fontFamily: "Courier Prime, monospace", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</label>
                      <input value={form[key]} onChange={e => handleField(key, e.target.value)} placeholder={ph} style={{ width: "100%", padding: "12px 14px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                    <button onClick={() => setStep(2)} style={{ flex: 1, padding: "14px", background: "#F5F0E8", color: "#555", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>← Retour</button>
                    <button onClick={handleOrder} style={{ flex: 2, padding: "14px", background: "#C9A84C", color: "#0D0D0D", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "800", cursor: "pointer" }}>Payer {finalTotal.toFixed(2)} € →</button>
                  </div>
                </div>
              )}
            </div>

            {/* Récapitulatif */}
            <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
              <h3 style={{ margin: "0 0 16px", fontFamily: "Playfair Display, serif", fontSize: "18px" }}>Récapitulatif</h3>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: "10px", marginBottom: "14px", alignItems: "center" }}>
                  <img src={item.cover} alt={item.title} style={{ width: "44px", height: "60px", objectFit: "cover", borderRadius: "4px" }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: "0 0 2px", fontSize: "13px", fontWeight: "700", lineHeight: 1.3 }}>{item.title}</p>
                    <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>×{item.qty}</p>
                  </div>
                  <span style={{ fontSize: "14px", fontWeight: "700" }}>{(item.price * item.qty).toFixed(2)} €</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #F0ECE4", paddingTop: "14px", marginTop: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "13px", color: "#888" }}>
                  <span>Sous-total</span><span>{total.toFixed(2)} €</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px", fontSize: "13px", color: "#888" }}>
                  <span>Livraison</span><span style={{ color: freeShipping ? "#2D6A4F" : undefined }}>{freeShipping ? "Gratuite" : "4.90 €"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Playfair Display, serif", fontSize: "20px", fontWeight: "800" }}>
                  <span>Total</span><span>{finalTotal.toFixed(2)} €</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function BookStore() {
  const [page, setPage] = useState("home"); // home | wishlist | checkout | about
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [sortBy, setSortBy] = useState("popular");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 60]);
  const [minRating, setMinRating] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);
  const [detailBook, setDetailBook] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => { setTimeout(() => setHeroVisible(true), 100); }, []);

  // ── Toast system ──
  const addToast = useCallback((message, icon = "✓", type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, icon, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2800);
  }, []);

  // ── Cart ──
  function addToCart(book) {
    setCart(prev => {
      const exists = prev.find(i => i.id === book.id);
      if (exists) return prev.map(i => i.id === book.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...book, qty: 1 }];
    });
    addToast(`"${book.title}" ajouté au panier`, "🛒", "success");
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i.id !== id));
  }

  function updateQty(id, qty) {
    if (qty <= 0) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  }

  // ── Wishlist ──
  function toggleWishlist(id) {
    const book = BOOKS.find(b => b.id === id);
    setWishlist(prev => {
      if (prev.includes(id)) {
        addToast(`Retiré de la liste de souhaits`, "♡", "wish");
        return prev.filter(x => x !== id);
      } else {
        addToast(`"${book?.title}" ajouté aux souhaits`, "♥", "wish");
        return [...prev, id];
      }
    });
  }

  // ── Navigate ──
  function navigateTo(p) {
    setPage(p);
    setShowCart(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToCatalog() {
    setPage("home");
    setTimeout(() => {
      document.getElementById("catalog-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  function goToPromos() {
    setPage("home");
    setActiveCategory("Tous");
    setSortBy("price-asc");
    setPriceRange([0, 15]);
    setTimeout(() => {
      document.getElementById("catalog-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // ── Filter & Sort ──
  let filtered = BOOKS.filter(b => {
    if (activeCategory !== "Tous" && b.category !== activeCategory) return false;
    if (b.price < priceRange[0] || b.price > priceRange[1]) return false;
    if (b.rating < minRating) return false;
    if (search && !b.title.toLowerCase().includes(search.toLowerCase()) && !b.author.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "popular") return b.reviews - a.reviews;
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "newest") return b.year - a.year;
    return 0;
  });

  const featuredBooks = BOOKS.filter(b => b.popular).slice(0, 4);
  const newBooks = BOOKS.filter(b => b.isNew);
  const promoBooks = BOOKS.filter(b => b.oldPrice);

  // ─── RENDER PAGES ──────────────────────────────────────────────────────────

  if (page === "wishlist") return (
    <>
      <WishlistPage wishlist={wishlist} onClose={() => setPage("home")} onAddToCart={addToCart} onWishlist={toggleWishlist} onOpenDetail={setDetailBook} />
      {detailBook && <BookDetailModal book={detailBook} onClose={() => setDetailBook(null)} onAddToCart={addToCart} onWishlist={toggleWishlist} wishlist={wishlist} />}
      <ToastContainer toasts={toasts} />
    </>
  );

  if (page === "checkout") return (
    <>
      <CheckoutPage cart={cart} onClose={() => setPage("home")} onOrderComplete={() => { setCart([]); setPage("home"); }} />
      <ToastContainer toasts={toasts} />
    </>
  );

  if (page === "about") return (
    <div style={{ minHeight: "100vh", background: "#FAF8F5" }}>
      <style>{globalStyles}</style>
      {renderNav()}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "80px 24px" }}>
        <p style={{ color: "#C9A84C", fontFamily: "Courier Prime, monospace", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "16px" }}>✦ Notre histoire</p>
        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: "48px", fontWeight: "900", margin: "0 0 24px", lineHeight: 1.1 }}>Une librairie née de la passion des livres</h1>
        <p style={{ fontSize: "16px", color: "#555", lineHeight: 1.8, marginBottom: "24px" }}>Fondée en 2020 en plein confinement, Librairie Lumière est née d'un constat simple : les livres sont une lumière dans l'obscurité. Notre équipe de passionnés sélectionne chaque titre avec soin, pour vous offrir le meilleur de la littérature mondiale.</p>
        <p style={{ fontSize: "16px", color: "#555", lineHeight: 1.8, marginBottom: "40px" }}>De Paris à Madagascar, nous livrons partout en France et à l'international. Avec plus de 12 000 titres disponibles et une note moyenne de 4.8 étoiles, nous sommes fiers de votre confiance.</p>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          {[["12 000+", "Titres disponibles"], ["4.8 ★", "Note moyenne"], ["50 000+", "Clients satisfaits"], ["2020", "Année de création"]].map(([n, l]) => (
            <div key={l} style={{ background: "#fff", borderRadius: "14px", padding: "24px", flex: "1 1 160px", textAlign: "center", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
              <div style={{ fontFamily: "Playfair Display, serif", fontSize: "32px", fontWeight: "900", color: "#C9A84C" }}>{n}</div>
              <div style={{ fontSize: "13px", color: "#888", marginTop: "6px" }}>{l}</div>
            </div>
          ))}
        </div>
        <button onClick={() => setPage("home")} style={{ marginTop: "40px", padding: "14px 32px", background: "#0D0D0D", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontSize: "15px", fontWeight: "700" }}>← Retour au catalogue</button>
      </div>
      <ToastContainer toasts={toasts} />
    </div>
  );

  // ─── HOME PAGE ─────────────────────────────────────────────────────────────

  function renderNav() {
    return (
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(13,13,13,0.97)", backdropFilter: "blur(16px)", borderBottom: "1px solid #222" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px" }}>
          <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
            <div style={{ width: "36px", height: "36px", background: "#C9A84C", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "18px" }}>📖</span>
            </div>
            <span style={{ fontFamily: "Playfair Display, serif", fontSize: "22px", color: "#fff", fontWeight: "900", letterSpacing: "-0.5px" }}>Librairie <span style={{ color: "#C9A84C" }}>Lumière</span></span>
          </div>

          <div className="nav-links" style={{ display: "flex", gap: "32px" }}>
            {[["Catalogue", goToCatalog], ["Nouveautés", () => { setPage("home"); setActiveCategory("Tous"); setSortBy("newest"); setTimeout(goToCatalog, 100); }], ["Promotions", goToPromos], ["À propos", () => navigateTo("about")]].map(([l, fn]) => (
              <button key={l} onClick={fn} style={{ background: "none", border: "none", color: "#aaa", fontSize: "14px", fontWeight: "500", letterSpacing: "0.3px", cursor: "pointer", transition: "color 0.2s", padding: "0" }}
                onMouseEnter={e => e.target.style.color = "#C9A84C"} onMouseLeave={e => e.target.style.color = "#aaa"}>{l}</button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#1A1A1A", borderRadius: "8px", padding: "8px 14px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher..." style={{ background: "none", border: "none", outline: "none", color: "#fff", fontSize: "13px", width: "140px", fontFamily: "Inter, sans-serif" }} />
              {search && <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: "16px", lineHeight: 1 }}>×</button>}
            </div>
            {/* Wishlist btn */}
            <button onClick={() => navigateTo("wishlist")} style={{ position: "relative", background: wishlist.length ? "#8B2635" : "#1A1A1A", border: "none", borderRadius: "8px", padding: "10px 14px", cursor: "pointer", color: "#fff", fontSize: "18px" }}>
              {wishlist.length ? "♥" : "♡"}
              {wishlist.length > 0 && <span style={{ position: "absolute", top: "-6px", right: "-6px", background: "#C9A84C", color: "#0D0D0D", borderRadius: "50%", width: "18px", height: "18px", fontSize: "10px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center" }}>{wishlist.length}</span>}
            </button>
            <button onClick={() => setShowCart(true)} style={{
              position: "relative", background: "#C9A84C", border: "none", borderRadius: "8px",
              padding: "10px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D0D0D" strokeWidth="2.5"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#0D0D0D" }}>Panier</span>
              {cartCount > 0 && <span style={{ background: "#8B2635", color: "#fff", borderRadius: "50%", width: "18px", height: "18px", fontSize: "10px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#FAF8F5", minHeight: "100vh" }}>
      <style>{globalStyles}</style>

      {renderNav()}

      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #0D0D0D 0%, #1A1A2E 50%, #0D0D0D 100%)", padding: "80px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "-60px", left: "10%", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(139,38,53,0.1) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "40px" }}>
          <div style={{ flex: 1, animation: heroVisible ? "fadeUp 0.8s ease forwards" : "none", opacity: heroVisible ? 1 : 0 }}>
            <p style={{ color: "#C9A84C", fontFamily: "Courier Prime, monospace", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "20px" }}>✦ Librairie en ligne depuis 2020</p>
            <h1 className="hero-title" style={{ fontFamily: "Playfair Display, serif", fontSize: "62px", color: "#fff", margin: "0 0 20px", lineHeight: "1.1", fontWeight: "900" }}>
              Des livres qui<br /><span style={{ color: "#C9A84C", fontStyle: "italic" }}>transforment</span><br />votre monde
            </h1>
            <p className="hero-sub" style={{ color: "#888", fontSize: "17px", lineHeight: "1.7", maxWidth: "480px", marginBottom: "36px", fontFamily: "Inter, sans-serif" }}>
              Explorez notre collection de plus de <strong style={{ color: "#C9A84C" }}>12 000 titres</strong> soigneusement sélectionnés — romans, essais, sciences, art et bien plus.
            </p>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <button onClick={goToCatalog} style={{ padding: "16px 36px", background: "#C9A84C", color: "#0D0D0D", border: "none", borderRadius: "10px", fontSize: "15px", fontFamily: "Inter, sans-serif", fontWeight: "700", cursor: "pointer", letterSpacing: "0.3px" }}>Explorer le catalogue →</button>
              <button onClick={goToPromos} style={{ padding: "16px 28px", background: "transparent", color: "#fff", border: "1px solid #444", borderRadius: "10px", fontSize: "15px", fontFamily: "Inter, sans-serif", fontWeight: "500", cursor: "pointer", transition: "border-color 0.2s" }} onMouseEnter={e => e.currentTarget.style.borderColor = "#C9A84C"} onMouseLeave={e => e.currentTarget.style.borderColor = "#444"}>Voir les promotions</button>
            </div>
            <div style={{ marginTop: "48px", display: "flex", gap: "36px", flexWrap: "wrap" }}>
              {[["12K+", "Titres"], ["4.8★", "Note moyenne"], ["Free", "Livraison > 25€"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "Playfair Display, serif", fontSize: "28px", color: "#fff", fontWeight: "900" }}>{n}</div>
                  <div style={{ fontSize: "12px", color: "#666", fontFamily: "Courier Prime, monospace", letterSpacing: "1px", textTransform: "uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-books" style={{ display: "flex", gap: "16px", alignItems: "flex-end" }}>
            {featuredBooks.slice(0, 3).map((book, i) => (
              <div key={book.id} style={{
                width: i === 1 ? "140px" : "110px",
                height: i === 1 ? "200px" : "160px",
                borderRadius: "8px", overflow: "hidden",
                boxShadow: "8px 16px 40px rgba(0,0,0,0.6)",
                animation: `float ${2.5 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
                transform: i === 0 ? "rotate(-6deg)" : i === 2 ? "rotate(5deg)" : "none",
                cursor: "pointer",
              }} onClick={() => setDetailBook(book)}>
                <img src={book.cover} alt={book.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES PILLS */}
      <div style={{ background: "#fff", borderBottom: "1px solid #F0ECE4", position: "sticky", top: "68px", zIndex: 90 }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px", display: "flex", gap: "8px", overflowX: "auto", scrollbarWidth: "none" }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: "14px 20px", background: activeCategory === cat ? "#0D0D0D" : "transparent",
              color: activeCategory === cat ? "#fff" : "#666", border: "none", cursor: "pointer",
              fontSize: "13px", fontFamily: "Inter, sans-serif", fontWeight: activeCategory === cat ? "700" : "500",
              whiteSpace: "nowrap", borderBottom: activeCategory === cat ? "3px solid #C9A84C" : "3px solid transparent",
              transition: "all 0.2s",
            }}>{cat}</button>
          ))}
        </div>
      </div>

      {/* NOUVEAUTÉS BAND */}
      {activeCategory === "Tous" && !search && newBooks.length > 0 && (
        <section style={{ background: "#0D0D0D", padding: "40px 24px" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "24px" }}>
              <h2 style={{ margin: 0, fontFamily: "Playfair Display, serif", fontSize: "28px", color: "#fff", fontWeight: "900" }}>Nouveautés</h2>
              <span style={{ fontFamily: "Courier Prime, monospace", fontSize: "11px", color: "#C9A84C", letterSpacing: "2px", textTransform: "uppercase" }}>✦ Vient de paraître</span>
            </div>
            <div style={{ display: "flex", gap: "16px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
              {newBooks.map(book => (
                <div key={book.id} onClick={() => setDetailBook(book)} style={{ flexShrink: 0, width: "160px", cursor: "pointer" }}>
                  <div style={{ position: "relative", marginBottom: "10px" }}>
                    <img src={book.cover} alt={book.title} style={{ width: "160px", height: "220px", objectFit: "cover", borderRadius: "8px", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }} />
                    <span style={{ position: "absolute", top: "8px", left: "8px", background: "#C9A84C", color: "#0D0D0D", fontSize: "9px", fontFamily: "Courier Prime, monospace", fontWeight: "700", padding: "2px 8px", borderRadius: "20px", letterSpacing: "1px" }}>NOUVEAU</span>
                  </div>
                  <p style={{ margin: "0 0 2px", color: "#fff", fontSize: "14px", fontFamily: "Playfair Display, serif", fontWeight: "700", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{book.title}</p>
                  <p style={{ margin: "0 0 6px", color: "#888", fontSize: "12px" }}>{book.author}</p>
                  <p style={{ margin: 0, color: "#C9A84C", fontSize: "15px", fontWeight: "800", fontFamily: "Playfair Display, serif" }}>{book.price.toFixed(2)} €</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURED */}
      {activeCategory === "Tous" && !search && (
        <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "56px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "28px" }}>
            <h2 style={{ margin: 0, fontFamily: "Playfair Display, serif", fontSize: "32px", color: "#0D0D0D", fontWeight: "900" }}>Coups de cœur</h2>
            <span style={{ fontFamily: "Courier Prime, monospace", fontSize: "12px", color: "#C9A84C", letterSpacing: "2px", textTransform: "uppercase" }}>✦ Sélection</span>
          </div>
          <div className="featured-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
            {featuredBooks.map(book => <BookCard key={book.id} book={book} view="grid" onAddToCart={addToCart} onWishlist={toggleWishlist} wishlist={wishlist} onOpenDetail={setDetailBook} />)}
          </div>
        </section>
      )}

      {/* PROMOS BANNER */}
      {activeCategory === "Tous" && !search && promoBooks.length > 0 && (
        <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "48px 24px 0" }}>
          <div style={{ background: "linear-gradient(135deg, #8B2635, #C9454D)", borderRadius: "20px", padding: "36px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
            <div>
              <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "Courier Prime, monospace", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 10px" }}>Offres du moment</p>
              <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: "30px", color: "#fff", margin: "0 0 8px", fontWeight: "900" }}>Jusqu'à -{Math.max(...promoBooks.map(b => discount(b)))}% sur {promoBooks.length} titres</h2>
              <p style={{ color: "rgba(255,255,255,0.75)", margin: 0, fontSize: "15px" }}>Des classiques à prix réduit pour enrichir votre bibliothèque</p>
            </div>
            <button onClick={goToPromos} style={{ padding: "14px 32px", background: "#fff", color: "#8B2635", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "800", cursor: "pointer", whiteSpace: "nowrap" }}>Voir les promos →</button>
          </div>
        </section>
      )}

      {/* MAIN CATALOG */}
      <section id="catalog-section" style={{ maxWidth: "1400px", margin: "0 auto", padding: "56px 24px" }}>
        <div className="main-grid" style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "32px" }}>

          {/* SIDEBAR */}
          <aside className={`sidebar${mobileMenuOpen ? " open" : ""}`} style={{ display: "block" }}>
            {mobileMenuOpen && (
              <button onClick={() => setMobileMenuOpen(false)} style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", fontSize: "16px", cursor: "pointer", marginBottom: "20px", color: "#0D0D0D", fontWeight: "600" }}>← Fermer les filtres</button>
            )}
            <div style={{ background: "#fff", borderRadius: "16px", padding: "28px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", position: "sticky", top: "140px" }}>
              <h3 style={{ margin: "0 0 24px", fontFamily: "Playfair Display, serif", fontSize: "20px", color: "#0D0D0D", fontWeight: "700" }}>Filtres</h3>

              <div style={{ marginBottom: "28px" }}>
                <h4 style={{ margin: "0 0 14px", fontSize: "12px", fontFamily: "Courier Prime, monospace", color: "#C9A84C", letterSpacing: "2px", textTransform: "uppercase" }}>Catégorie</h4>
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                    display: "block", width: "100%", textAlign: "left", padding: "9px 12px",
                    background: activeCategory === cat ? "#F5F0E8" : "transparent",
                    color: activeCategory === cat ? "#0D0D0D" : "#666",
                    border: "none", borderRadius: "8px", cursor: "pointer",
                    fontSize: "14px", fontWeight: activeCategory === cat ? "700" : "400",
                    borderLeft: activeCategory === cat ? "3px solid #C9A84C" : "3px solid transparent",
                    transition: "all 0.15s",
                  }}>{cat}</button>
                ))}
              </div>

              <div style={{ marginBottom: "28px" }}>
                <h4 style={{ margin: "0 0 14px", fontSize: "12px", fontFamily: "Courier Prime, monospace", color: "#C9A84C", letterSpacing: "2px", textTransform: "uppercase" }}>Prix max</h4>
                <input type="range" min="0" max="60" value={priceRange[1]} onChange={e => setPriceRange([0, +e.target.value])} style={{ width: "100%", accentColor: "#C9A84C" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#888", marginTop: "6px" }}>
                  <span>0 €</span><span style={{ color: "#0D0D0D", fontWeight: "700" }}>{priceRange[1]} €</span>
                </div>
              </div>

              <div style={{ marginBottom: "28px" }}>
                <h4 style={{ margin: "0 0 14px", fontSize: "12px", fontFamily: "Courier Prime, monospace", color: "#C9A84C", letterSpacing: "2px", textTransform: "uppercase" }}>Note minimum</h4>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {[0, 4, 4.5, 4.8].map(r => (
                    <button key={r} onClick={() => setMinRating(r)} style={{
                      padding: "6px 14px", background: minRating === r ? "#0D0D0D" : "#F5F0E8",
                      color: minRating === r ? "#fff" : "#666", border: "none", borderRadius: "20px",
                      fontSize: "12px", cursor: "pointer", fontWeight: "600",
                    }}>{r === 0 ? "Tous" : `${r}+`}</button>
                  ))}
                </div>
              </div>

              <button onClick={() => { setActiveCategory("Tous"); setPriceRange([0, 60]); setMinRating(0); setSearch(""); }}
                style={{ width: "100%", padding: "12px", background: "#F5F0E8", color: "#666", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
                Réinitialiser les filtres
              </button>
            </div>
          </aside>

          {/* CATALOG */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <h2 style={{ margin: "0 0 4px", fontFamily: "Playfair Display, serif", fontSize: "28px", color: "#0D0D0D", fontWeight: "900" }}>
                  {activeCategory === "Tous" ? "Tous les livres" : activeCategory}
                </h2>
                <p style={{ margin: 0, fontSize: "13px", color: "#888" }}>{filtered.length} titre{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button className="filter-btn" onClick={() => setMobileMenuOpen(true)} style={{ display: "none", alignItems: "center", gap: "6px", padding: "10px 16px", background: "#fff", border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
                  ⚙️ Filtres
                </button>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                  padding: "10px 14px", background: "#fff", border: "1px solid #ddd", borderRadius: "8px",
                  fontSize: "13px", cursor: "pointer", outline: "none", color: "#0D0D0D",
                }}>
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <div style={{ display: "flex", border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden" }}>
                  {["grid", "list"].map(v => (
                    <button key={v} onClick={() => setView(v)} style={{
                      padding: "10px 12px", background: view === v ? "#0D0D0D" : "#fff",
                      color: view === v ? "#fff" : "#888", border: "none", cursor: "pointer", lineHeight: 1,
                    }}>
                      {v === "grid" ? "⊞" : "≡"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 0", background: "#fff", borderRadius: "16px" }}>
                <div style={{ fontSize: "56px", marginBottom: "16px" }}>🔍</div>
                <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: "24px", color: "#0D0D0D", margin: "0 0 8px" }}>Aucun résultat</h3>
                <p style={{ color: "#888" }}>Essayez d'autres mots-clés ou filtres.</p>
                <button onClick={() => { setActiveCategory("Tous"); setPriceRange([0, 60]); setMinRating(0); setSearch(""); }} style={{ marginTop: "16px", padding: "12px 28px", background: "#0D0D0D", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "700", fontSize: "14px" }}>Réinitialiser</button>
              </div>
            ) : view === "list" ? (
              <div>{filtered.map(b => <BookCard key={b.id} book={b} view="list" onAddToCart={addToCart} onWishlist={toggleWishlist} wishlist={wishlist} onOpenDetail={setDetailBook} />)}</div>
            ) : (
              <div className="book-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                {filtered.map(b => <BookCard key={b.id} book={b} view="grid" onAddToCart={addToCart} onWishlist={toggleWishlist} wishlist={wishlist} onOpenDetail={setDetailBook} />)}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0D0D0D", color: "#888", padding: "56px 24px 32px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "40px", marginBottom: "48px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <div style={{ width: "32px", height: "32px", background: "#C9A84C", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>📖</div>
                <span style={{ fontFamily: "Playfair Display, serif", fontSize: "18px", color: "#fff", fontWeight: "900" }}>Librairie <span style={{ color: "#C9A84C" }}>Lumière</span></span>
              </div>
              <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#666", fontFamily: "Inter, sans-serif" }}>Votre librairie en ligne de référence depuis 2020. Des milliers de titres, livrés chez vous.</p>
            </div>
            {[
              { title: "Catalogue", links: [["Romans", () => { setActiveCategory("Roman"); goToCatalog(); }], ["Science-Fiction", () => { setActiveCategory("Science-Fiction"); goToCatalog(); }], ["Histoire", () => { setActiveCategory("Histoire"); goToCatalog(); }], ["Art & Design", () => { setActiveCategory("Art & Design"); goToCatalog(); }], ["Biographie", () => { setActiveCategory("Biographie"); goToCatalog(); }]] },
              { title: "Service", links: [["Livraison", null], ["Retours", null], ["FAQ", null], ["Contact", null]] },
              { title: "À propos", links: [["Notre histoire", () => navigateTo("about")], ["Partenaires", null], ["CGV", null], ["Confidentialité", null]] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ margin: "0 0 16px", fontSize: "13px", fontFamily: "Courier Prime, monospace", color: "#C9A84C", letterSpacing: "2px", textTransform: "uppercase" }}>{col.title}</h4>
                {col.links.map(([l, fn]) => (
                  <div key={l} style={{ marginBottom: "10px" }}>
                    <button onClick={fn || undefined} style={{ background: "none", border: "none", color: "#666", fontSize: "14px", cursor: fn ? "pointer" : "default", padding: 0, transition: "color 0.2s" }}
                      onMouseEnter={e => { if (fn) e.target.style.color = "#fff"; }}
                      onMouseLeave={e => e.target.style.color = "#666"}>{l}</button>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #1A1A1A", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <p style={{ margin: 0, fontSize: "13px" }}>© 2024 Librairie Lumière. Tous droits réservés.</p>
            <p style={{ margin: 0, fontSize: "12px", fontFamily: "Courier Prime, monospace", color: "#444" }}>🇫🇷 Fait avec passion en France</p>
          </div>
        </div>
      </footer>

      {/* MODALS & OVERLAYS */}
      {detailBook && <BookDetailModal book={detailBook} onClose={() => setDetailBook(null)} onAddToCart={addToCart} onWishlist={toggleWishlist} wishlist={wishlist} />}
      {showCart && <CartDrawer items={cart} onClose={() => setShowCart(false)} onRemove={removeFromCart} onUpdateQty={updateQty} onCheckout={() => { setShowCart(false); navigateTo("checkout"); }} />}
      <ToastContainer toasts={toasts} />
    </div>
  );
}

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Inter:wght@400;500;600;700;800&family=Courier+Prime:wght@400;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #f1f1f1; }
  ::-webkit-scrollbar-thumb { background: #C9A84C; border-radius: 3px; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes slideInRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes progressBar { from { width: 0; } to { width: 100%; } }
  @media (max-width: 768px) {
    .hero-title { font-size: 38px !important; }
    .hero-sub { font-size: 15px !important; }
    .sidebar { display: none !important; }
    .sidebar.open { display: block !important; position: fixed; inset: 0; z-index: 200; overflow-y: auto; background: white; padding: 20px; }
    .main-grid { grid-template-columns: 1fr !important; }
    .book-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .featured-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .nav-links { display: none !important; }
    .filter-btn { display: flex !important; }
    .hero-books { display: none !important; }
  }
  @media (max-width: 480px) {
    .book-grid { grid-template-columns: 1fr !important; }
    .featured-grid { grid-template-columns: 1fr !important; }
  }
`;