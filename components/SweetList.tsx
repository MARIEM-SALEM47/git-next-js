"use client";

import { useState } from "react";
import SweetCard, { type Sweet } from "./SweetCard";

const sweets: Sweet[] = [
  { id: 1, name: "Fraisier", category: "Gâteaux", description: "Génoise légère, crème vanille et fraises fraîches.", price: 120, tone: "rose" },
  { id: 2, name: "Fondant au chocolat", category: "Gâteaux", description: "Un cœur coulant au chocolat noir.", price: 100, tone: "lilac" },
  { id: 3, name: "Tarte au citron", category: "Tartes", description: "Pâte croustillante et crème au citron.", price: 90, tone: "butter" },
  { id: 4, name: "Tarte aux pommes", category: "Tartes", description: "Pommes dorées et une touche de cannelle.", price: 80, tone: "mint" },
  { id: 5, name: "Cookie aux pépites", category: "Biscuits", description: "Croustillant dehors, moelleux dedans.", price: 30, tone: "peach" },
  { id: 6, name: "Sablé aux amandes", category: "Biscuits", description: "Un biscuit fondant aux amandes.", price: 40, tone: "sky" },
];

const categories = ["Tout", "Gâteaux", "Tartes", "Biscuits", "Favoris"];

// ignore les majuscules et les accents pendant la recherche
function simplify(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export default function SweetList() {
  const [selected, setSelected] = useState("Tout");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [details, setDetails] = useState<Sweet | null>(null);

  const visibleSweets = sweets.filter((sweet) => {
    const goodCategory =
      selected === "Tout" ||
      (selected === "Favoris" ? favorites.includes(sweet.id) : sweet.category === selected);
    return goodCategory && simplify(sweet.name).includes(simplify(search.trim()));
  });

  if (sort === "up") visibleSweets.sort((a, b) => a.price - b.price);
  if (sort === "down") visibleSweets.sort((a, b) => b.price - a.price);

  const cartItems = sweets.filter((sweet) => cart[sweet.id]);
  const count = cartItems.reduce((sum, sweet) => sum + cart[sweet.id], 0);
  const total = cartItems.reduce((sum, sweet) => sum + sweet.price * cart[sweet.id], 0);

  function changeQuantity(id: number, step: number) {
    setCart((current) => {
      const quantity = (current[id] || 0) + step;
      const next = { ...current, [id]: quantity };
      if (quantity <= 0) delete next[id];
      return next;
    });
  }

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  return (
    <section className="menu">
      <div className="toolbar">
        <input
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher une douceur..."
          aria-label="Rechercher"
        />
        <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier">
          <option value="default">Notre sélection</option>
          <option value="up">Prix croissant</option>
          <option value="down">Prix décroissant</option>
        </select>
      </div>

      <div className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={selected === category ? "active" : "choice"}
            onClick={() => setSelected(category)}
          >
            {category}
            {category === "Favoris" && " (" + favorites.length + ")"}
          </button>
        ))}
      </div>

      <div className="cards">
        {visibleSweets.map((sweet) => (
          <SweetCard
            key={sweet.id}
            sweet={sweet}
            isFavorite={favorites.includes(sweet.id)}
            onFavorite={() => toggleFavorite(sweet.id)}
            onDetails={() => setDetails(sweet)}
            onAdd={() => changeQuantity(sweet.id, 1)}
          />
        ))}
      </div>

      {visibleSweets.length === 0 && <p className="empty">Aucune douceur trouvée.</p>}

      <button className="cart-button" onClick={() => setIsCartOpen(true)}>
        Mon panier <span key={count}>{count}</span>
      </button>

      {isCartOpen && (
        <div className="overlay side" onClick={() => setIsCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setIsCartOpen(false)}>Fermer</button>
            <h2 className="name">Mon panier</h2>

            {count === 0 && <p>Votre panier est vide.</p>}

            {cartItems.map((sweet) => (
              <div className="line" key={sweet.id}>
                <div>
                  <strong>{sweet.name}</strong>
                  <p>{sweet.price * cart[sweet.id]} MRU</p>
                </div>
                <div className="quantity">
                  <button onClick={() => changeQuantity(sweet.id, -1)} aria-label="Retirer">−</button>
                  <span>{cart[sweet.id]}</span>
                  <button onClick={() => changeQuantity(sweet.id, 1)} aria-label="Ajouter">+</button>
                </div>
              </div>
            ))}

            <p className="total">Total : {total} MRU</p>
            <p className="note">Version de démonstration : aucune commande n’est envoyée.</p>
          </aside>
        </div>
      )}

      {details && (
        <div className="overlay center" onClick={() => setDetails(null)}>
          <div className={"modal " + details.tone} onClick={(e) => e.stopPropagation()}>
            <div className="plate">{details.name.charAt(0)}</div>
            <p className="category">{details.category}</p>
            <h2 className="name">{details.name}</h2>
            <p>{details.description}</p>
            <p className="price">{details.price} MRU</p>
            <div className="actions">
              <button className="ghost" onClick={() => setDetails(null)}>Fermer</button>
              <button
                className="main-button"
                onClick={() => {
                  changeQuantity(details.id, 1);
                  setDetails(null);
                }}
              >
                Ajouter au panier
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
