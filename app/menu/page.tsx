import Link from "next/link";
import SweetList from "../../components/SweetList";

export default function Menu() {
  return (
    <main className={"page"}>
      <link rel="stylesheet" href="/menu.css" />
      <header className={"hero"}>
        <Link href="/" className={"back"}>
          ← Retour à l’accueil
        </Link>
        <p className={"label"}>Pâtisserie artisanale</p>
        <h1 className={"title"}>Nos douceurs</h1>
        <p className={"intro"}>
          Découvrez notre sélection de gâteaux, de tartes et de biscuits.
        </p>
      </header>

      <SweetList />

      <section className={"about"}>
        <h2 className={"name"}>Le goût du fait maison</h2>
        <p>Des recettes simples et gourmandes, pour tous vos moments à partager.</p>
      </section>

      <footer className={"footer"}>© 2026 Nos douceurs</footer>
    </main>
  );
}