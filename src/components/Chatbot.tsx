import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Phone } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const PHONE = "+212 665 135 375";
const TEL = "tel:+212665135375";

const REPLIES: Record<string, { label: string; answer: string; href?: string }> = {
  solutions: {
    label: "Voir les solutions",
    answer:
      "Revêtis est spécialisée dans les revêtements de sols et de murs. Le détail des gammes vous sera présenté directement par notre équipe selon votre projet.",
    href: "#solutions",
  },
  devis: {
    label: "Demander un devis",
    answer: "Avec plaisir. Remplissez le formulaire de contact ou appelez-nous au " + PHONE + ".",
    href: "#contact",
  },
  question: {
    label: "Poser une question",
    answer:
      "Je peux vous renseigner sur les informations confirmées : Revêtis est une SARL créée en 2004 à Casablanca, spécialisée dans les revêtements de sols et murs, avec une équipe de 50 à 100 personnes. Pour toute autre question, notre équipe vous répondra directement.",
  },
  contact: {
    label: "Contacter Revêtis",
    answer: "Téléphone : " + PHONE + "\nAdresse : 4 allée des Roseaux – ex Étang, 20050 Casablanca.",
  },
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Bonjour, je suis l'assistant Revêtis. Comment puis-je vous aider ?" },
  ]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);

  const pick = (k: string) => {
    const r = REPLIES[k];
    if (!r) return;
    setMsgs((m) => [...m, { from: "user", text: r.label }, { from: "bot", text: r.answer }]);
    if (r.href) setTimeout(() => document.querySelector(r.href!)?.scrollIntoView({ behavior: "smooth" }), 600);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div
          role="dialog"
          aria-label="Assistant Revêtis"
          className="rise mb-3 flex h-[28rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-2xl"
        >
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div>
              <p className="font-display text-xl leading-none">Revêtis</p>
              <p className="text-xs opacity-70">Assistant</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer" className="opacity-80 hover:opacity-100">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={
                  "max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 " +
                  (m.from === "bot" ? "bg-muted text-foreground" : "ml-auto bg-primary text-primary-foreground")
                }
              >
                {m.text}
              </p>
            ))}
            <div ref={end} />
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border p-3">
            {Object.entries(REPLIES).map(([k, r]) => (
              <button
                key={k}
                onClick={() => pick(k)}
                className="rounded-full border border-border px-3 py-1.5 text-xs transition-colors hover:border-accent hover:bg-secondary"
              >
                {r.label}
              </button>
            ))}
            <a href={TEL} className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-xs text-accent-foreground">
              <Phone className="h-3 w-3" /> Appeler
            </a>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Fermer l'assistant" : "Ouvrir l'assistant"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
