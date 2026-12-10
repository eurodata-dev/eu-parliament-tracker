"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "./status.module.css";

// not-found pages get no params from Next, so the language is read on the client
const TEXT: Record<string, [string, string, string]> = {
  en: ["This page doesn't exist.", "The vote or MEP you're looking for may have moved, or the link is wrong.", "Back to the homepage"],
  fr: ["Cette page n'existe pas.", "Le vote ou le député que vous cherchez a peut-être été déplacé, ou le lien est erroné.", "Retour à l'accueil"],
  de: ["Diese Seite gibt es nicht.", "Die gesuchte Abstimmung oder der Abgeordnete wurde vielleicht verschoben, oder der Link ist falsch.", "Zur Startseite"],
  nl: ["Deze pagina bestaat niet.", "De stemming of het lid dat je zoekt is misschien verplaatst, of de link klopt niet.", "Terug naar de startpagina"],
  es: ["Esta página no existe.", "Puede que la votación o el eurodiputado que buscas se haya movido, o que el enlace sea incorrecto.", "Volver al inicio"],
  it: ["Questa pagina non esiste.", "La votazione o l'eurodeputato che cerchi potrebbe essere stato spostato, oppure il link è sbagliato.", "Torna alla home"],
};

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const [title, lede, home] = TEXT[params?.locale ?? "en"] ?? TEXT.en;
  return (
    <div className={`container ${styles.page}`}>
      <p className="eyebrow">404</p>
      <h1>{title}</h1>
      <p>{lede}</p>
      <Link href="/" className="more-link">
        ← {home}
      </Link>
    </div>
  );
}
