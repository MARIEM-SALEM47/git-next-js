export type Sweet = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  tone: string;
};

type SweetCardProps = {
  sweet: Sweet;
  isFavorite: boolean;
  onFavorite: () => void;
  onDetails: () => void;
  onAdd: () => void;
};

export default function SweetCard({ sweet, isFavorite, onFavorite, onDetails, onAdd }: SweetCardProps) {
  return (
    <article className={"card " + sweet.tone}>
      <button
        className={isFavorite ? "heart liked" : "heart"}
        onClick={onFavorite}
        aria-label="Favori"
        aria-pressed={isFavorite}
      >
        {isFavorite ? "♥︎" : "♡︎"}
      </button>

      <div className="plate">{sweet.name.charAt(0)}</div>
      <p className="category">{sweet.category}</p>
      <h2 className="name">{sweet.name}</h2>
      <p className="price">{sweet.price} MRU</p>

      <div className="actions">
        <button className="ghost" onClick={onDetails}>Détails</button>
        <button className="main-button" onClick={onAdd}>Ajouter</button>
      </div>
    </article>
  );
}
