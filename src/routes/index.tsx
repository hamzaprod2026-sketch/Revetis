import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, MapPin, ArrowRight, Plus, Menu, X } from "lucide-react";
import hero from "@/assets/hero.jpg";
import sols from "@/assets/sols.jpg";
import murs from "@/assets/murs.jpg";
import realisation1 from "@/assets/Projet01.jpg";
import realisation2 from "@/assets/Projet 02.jpeg";
import realisation3 from "@/assets/Projet 03.jpg";
import realisation4 from "@/assets/Projet04.jpg";
import { Chatbot } from "@/components/Chatbot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Revêtis — Revêtements de sols et murs à Casablanca" },
      {
        name: "description",
        content: "Revêtis, spécialiste des revêtements de sols et murs à Casablanca depuis 2004. Demandez votre devis.",
      },
      { property: "og:title", content: "Revêtis — Revêtements de sols et murs à Casablanca" },
      { property: "og:description", content: "Des revêtements qui donnent du caractère à vos espaces. Depuis 2004 à Casablanca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "+212 665 135 375";
const TEL = "tel:+212665135375";
const WA = "https://wa.me/212665135375";
const ADDRESS = "4 allée des Roseaux – ex Étang, 20050 Casablanca";

const nav = [
  ["Revêtis", "#apropos"],
  ["Solutions", "#solutions"],
  ["Approche", "#approche"],
  ["Réalisations", "#realisations"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-sm border border-current px-6 py-3.5 text-sm font-medium transition-colors hover:bg-foreground/5";

function Eyebrow({ n, children }: { n: string; children: string }) {
  return (
    <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span className="text-accent">{n}</span>
      <span className="h-px w-8 bg-border" />
      {children}
    </p>
  );
}

function Index() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#" className="font-display text-2xl tracking-tight">
            Revêtis
          </a>
          <nav className="hidden gap-8 text-sm lg:flex" aria-label="Navigation principale">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="text-muted-foreground transition-colors hover:text-foreground">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className={btnPrimary + " hidden !py-2.5 sm:inline-flex"}>
              Demander un devis
            </a>
            <button className="lg:hidden" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="border-t border-border bg-background px-5 py-4 lg:hidden">
            {[...nav, ["Demander un devis", "#contact"]].map(([l, h]) => (
              <a key={l} href={h} onClick={() => setMenu(false)} className="block py-2.5 text-base">
                {l}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pt-16">
        <img src={hero} alt="Intérieur minimaliste aux sols en pierre et murs texturés" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 text-primary-foreground md:px-8 md:pb-24">
          <p className="rise mb-6 text-xs uppercase tracking-[0.3em] opacity-80">Casablanca · Depuis 2004</p>
          <h1 className="rise max-w-4xl font-display text-5xl leading-[0.95] sm:text-6xl md:text-8xl" style={{ animationDelay: "0.1s" }}>
            Des revêtements qui donnent du <em>caractère</em> à vos espaces.
          </h1>
          <p className="rise mt-6 max-w-lg text-base opacity-85 md:text-lg" style={{ animationDelay: "0.2s" }}>
            Revêtis accompagne vos projets de revêtements de sols et de murs, de l'idée à la réalisation.
          </p>
          <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary-foreground px-6 py-3.5 text-sm font-medium text-primary transition-opacity hover:opacity-90">
              Demander un devis <ArrowRight className="h-4 w-4" />
            </a>
            <a href={TEL} className={btnGhost + " hover:!bg-primary-foreground/10"}>
              <Phone className="h-4 w-4" /> Appeler Revêtis
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="apropos" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow n="01">Revêtis</Eyebrow>
          </div>
          <div className="md:col-span-8">
            <p className="font-display text-3xl leading-tight md:text-5xl">
              Depuis 2004, Revêtis met son savoir-faire au service des <em className="text-accent">sols et des murs</em> de vos espaces, à Casablanca.
            </p>
            <p className="mt-8 max-w-2xl text-muted-foreground">
              Entreprise marocaine constituée en SARL, Revêtis réunit une équipe de 50 à 100 personnes dédiée aux solutions de revêtement. Notre regard est celui de l'architecture : la matière, la lumière et la qualité de mise en œuvre.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="bg-muted/60 py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Eyebrow n="02">Nos solutions</Eyebrow>
          <h2 className="max-w-2xl font-display text-4xl md:text-6xl">Deux surfaces, une même exigence.</h2>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {[
              { img: murs, t: "Revêtements muraux", d: "Des solutions pour habiller vos murs avec justesse et caractère.", alt: "Texture de revêtement mural minéral" },
              { img: sols, t: "Revêtements de sols", d: "Des sols pensés pour durer et sublimer chaque espace.", alt: "Échantillons de matériaux de sol" },
            ]
              .reverse()
              .map((s) => (
                <article key={s.t} className="group">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={s.img} alt={s.alt} loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl">{s.t}</h3>
                  <p className="mt-2 text-muted-foreground">{s.d}</p>
                </article>
              ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Le détail de nos gammes vous est présenté selon votre projet —{" "}
            <a href="#contact" className="underline underline-offset-4 hover:text-foreground">
              contactez-nous
            </a>
            . Visuels d'illustration.
          </p>
        </div>
      </section>

      {/* Approche */}
      <section id="approche" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <Eyebrow n="03">Notre approche</Eyebrow>
        <h2 className="max-w-3xl font-display text-4xl md:text-6xl">Un accompagnement de projet, pas seulement un produit.</h2>
        <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {[
            ["Écoute", "Comprendre vos espaces, vos usages et vos attentes avant toute proposition."],
            ["Conseil", "Vous orienter vers les revêtements adaptés à votre projet de sols ou de murs."],
            ["Suivi", "Une équipe structurée pour vous accompagner jusqu'à l'aboutissement."],
          ].map(([t, d]) => (
            <div key={t} className="bg-background p-8 md:p-10">
              <h3 className="font-display text-3xl">{t}</h3>
              <p className="mt-4 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Réalisations */}
      <section id="realisations" className="bg-primary py-24 text-primary-foreground md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="mb-6 text-xs uppercase tracking-[0.25em] opacity-60">
            <span className="text-accent">04</span> — Nos réalisations
          </p>
          <h2 className="max-w-2xl font-display text-4xl md:text-6xl">Bientôt en images.</h2>
          <p className="mt-6 max-w-xl opacity-70">
            Nous préparons une sélection de nos chantiers réels. En attendant, nous pouvons vous présenter des projets sur demande.
          </p>



          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              realisation1,
              realisation2,
              realisation3,
              realisation4,
            ].map((image, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-lg ${i % 2 ? "aspect-[3/4]" : "aspect-square"
                  }`}
              >
                <img
                  src={image}
                  alt={`Réalisation ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
              </div>
            ))}
          </div>



        </div>
      </section>

      {/* Processus */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <Eyebrow n="05">Processus</Eyebrow>
        <h2 className="max-w-2xl font-display text-4xl md:text-6xl">De votre demande à votre espace.</h2>
        <ol className="mt-16 grid gap-10 md:grid-cols-4">
          {[
            ["Prise de contact", "Vous nous présentez votre projet par téléphone ou via le formulaire."],
            ["Échange", "Nous précisons ensemble vos besoins en sols et murs."],
            ["Proposition", "Vous recevez une proposition adaptée à votre projet."],
            ["Réalisation", "Notre équipe vous accompagne jusqu'au résultat."],
          ].map(([t, d], i) => (
            <li key={t} className="border-t border-foreground pt-6">
              <span className="font-display text-5xl text-accent">0{i + 1}</span>
              <h3 className="mt-4 font-medium">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Réassurance */}
      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px md:grid-cols-4">
          {[
            ["2004", "Année de création"],
            ["50–100", "Collaborateurs"],
            ["SARL", "Entreprise marocaine"],
            ["Casablanca", "Siège"],
          ].map(([v, l]) => (
            <div key={l} className="px-5 py-12 text-center md:py-16">
              <p className="font-display text-4xl md:text-5xl">{v}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-5 py-24 md:px-8 md:py-36">
        <Eyebrow n="06">Questions fréquentes</Eyebrow>
        <div className="divide-y divide-border border-y border-border">
          {[
            ["Quelle est l'activité de Revêtis ?", "Revêtis est spécialisée dans les revêtements de sols et de murs."],
            ["Où êtes-vous situés ?", "Nous sommes basés à Casablanca : " + ADDRESS + "."],
            ["Depuis quand existe Revêtis ?", "Revêtis a été créée en 2004. C'est une SARL marocaine qui compte entre 50 et 100 personnes."],
            ["Comment obtenir un devis ?", "Remplissez le formulaire de contact ci-dessous ou appelez-nous au " + PHONE + "."],
            ["Quelles gammes proposez-vous ?", "Nos gammes vous sont présentées directement par notre équipe en fonction de votre projet. Contactez-nous pour en discuter."],
          ].map(([q, a]) => (
            <details key={q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                {q}
                <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-4 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden">
        <img src={sols} alt="" loading="lazy" width={1024} height={1280} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center text-primary-foreground md:px-8 md:py-36">
          <h2 className="mx-auto max-w-3xl font-display text-4xl md:text-7xl">Vous avez un projet de revêtement ? Parlons-en.</h2>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary-foreground px-6 py-3.5 text-sm font-medium text-primary">
              Demander un devis <ArrowRight className="h-4 w-4" />
            </a>
            <a href={TEL} className={btnGhost}>
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
          </div>
        </div>
      </section>

      <Contact />

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p className="font-display text-2xl text-foreground">Revêtis</p>
          <p>Revêtements de sols et murs · Casablanca</p>
          <p>© {new Date().getFullYear()} Revêtis SARL</p>
        </div>
      </footer>

      <Chatbot />
    </div>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const txt = `Bonjour Revêtis, je souhaite un devis.\nNom : ${f.get("nom")}\nTéléphone : ${f.get("tel")}\nProjet : ${f.get("projet")}\n${f.get("message")}`;
    window.open(`${WA}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
    setSent(true);
  };
  const field = "w-full border-b border-border bg-transparent py-3 outline-none transition-colors focus:border-foreground";
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <Eyebrow n="07">Contact</Eyebrow>
          <h2 className="font-display text-4xl md:text-6xl">Nous contacter</h2>
          <div className="mt-10 space-y-6">
            <a href={TEL} className="flex items-start gap-4 hover:text-accent">
              <Phone className="mt-1 h-5 w-5" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">Téléphone</span>
                <span className="text-xl">{PHONE}</span>
              </span>
            </a>
            <a href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener" className="flex items-start gap-4 hover:text-accent">
              <MapPin className="mt-1 h-5 w-5" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">Adresse</span>
                <span className="text-xl">{ADDRESS}</span>
              </span>
            </a>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-6">
          <label className="block">
            <span className="text-sm text-muted-foreground">Nom complet</span>
            <input name="nom" required maxLength={100} className={field} />
          </label>
          <label className="block">
            <span className="text-sm text-muted-foreground">Téléphone</span>
            <input name="tel" type="tel" required maxLength={30} className={field} />
          </label>
          <label className="block">
            <span className="text-sm text-muted-foreground">Type de projet</span>
            <select name="projet" className={field}>
              <option>Revêtement de sols</option>
              <option>Revêtement de murs</option>
              <option>Sols et murs</option>
              <option>Autre</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-muted-foreground">Votre message</span>
            <textarea name="message" rows={4} maxLength={1000} className={field + " resize-none"} />
          </label>
          <button type="submit" className={btnPrimary + " w-full sm:w-auto"}>
            Demander un devis <ArrowRight className="h-4 w-4" />
          </button>
          {sent && <p className="text-sm text-muted-foreground">Votre demande s'ouvre dans WhatsApp — il ne reste qu'à l'envoyer.</p>}
        </form>
      </div>
    </section>
  );
}
