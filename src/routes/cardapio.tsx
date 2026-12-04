import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Moon, Truck } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SITE_URL, canonicalUrl, img } from "@/lib/site";
import {
  PEDIDO_TELEFONE,
  PEDIDO_WHATS_URL,
  almocoGrupos,
  cafeDaManha,
  categorias,
  destaquesPreco,
  lanches,
  marmitaIcone as MarmitaIcon,
  precos,
} from "@/lib/cardapio";

export const Route = createFileRoute("/cardapio")({
  head: () => ({
    meta: [
      { title: "Cardápio | Delicatensse Soares" },
      {
        name: "description",
        content:
          "Cardápio da Delicatensse Soares: café da manhã, lanches, almoço, marmitas e janta. Faça seu pedido pelo WhatsApp, com delivery.",
      },
      { property: "og:title", content: "Cardápio | Delicatensse Soares" },
      {
        property: "og:description",
        content: "Café da manhã, lanches, almoço, marmitas e janta. Peça pelo WhatsApp.",
      },
      { property: "og:image", content: `${SITE_URL}${img.salaoB.url}` },
      { name: "twitter:image", content: `${SITE_URL}${img.salaoB.url}` },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/cardapio") }],
  }),
  component: Cardapio,
});

function useSecaoAtiva() {
  const [ativa, setAtiva] = useState<string>(categorias[0].id);

  useEffect(() => {
    const elementos = categorias
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entradas) => {
        const visiveis = entradas.filter((e) => e.isIntersecting);
        const ultima = visiveis[visiveis.length - 1];
        if (ultima) setAtiva(ultima.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ativa;
}

function SeloPreco({ valor, className = "" }: { valor: string; className?: string }) {
  return (
    <span
      className={`inline-block rounded-full px-5 py-2 font-display font-black text-ink ${className}`}
      style={{ background: "var(--gradient-heat)" }}
    >
      {valor}
    </span>
  );
}

function ListaDeItens({ itens }: { itens: readonly string[] }) {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {itens.map((item, i) => (
        <li key={item}>
          <Reveal delay={i * 70} className="h-full">
            <div className="flex h-full items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 font-semibold shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-md">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: "var(--gradient-heat)" }}
              />
              {item}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function Cardapio() {
  const ativa = useSecaoAtiva();

  return (
    <div className="animate-page-enter">
      {/* Abertura + destaque de preços */}
      <section className="relative overflow-hidden bg-ink py-16 text-background sm:py-24">
        <img
          src={img.salaoB.url}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative mx-auto max-w-6xl px-4">
          <Reveal>
            <h1 className="font-display text-4xl font-black sm:text-6xl">Cardápio</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-background/80">
              Café da manhã, lanches, almoço, marmitas e janta. Escolha a categoria e faça seu
              pedido pelo WhatsApp.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {destaquesPreco.map((d, i) => (
              <li key={d.id}>
                <Reveal delay={i * 110} className="h-full">
                  <a
                    href={`#${d.id}`}
                    className="group flex h-full items-center gap-4 rounded-3xl border border-background/15 bg-background/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/70 hover:bg-background/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  >
                    <d.icone className="h-8 w-8 shrink-0 text-secondary" aria-hidden="true" />
                    <span>
                      <span className="block font-display text-sm font-bold text-background/80">
                        {d.rotulo}
                      </span>
                      <span className="block font-display text-3xl font-black text-secondary sm:text-4xl">
                        {d.valor}
                      </span>
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Navegação por categorias */}
      <nav
        aria-label="Categorias do cardápio"
        className="sticky top-[69px] z-40 border-b border-border bg-background"
      >
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categorias.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                aria-current={ativa === c.id ? "true" : undefined}
                className={`block rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                  ativa === c.id
                    ? "border-transparent text-ink"
                    : "border-border hover:border-primary hover:text-primary"
                }`}
                style={ativa === c.id ? { background: "var(--gradient-heat)" } : undefined}
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Café da Manhã */}
      <section id="cafe" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <h2 className="font-display text-3xl font-black sm:text-5xl">Café da Manhã</h2>
            <SeloPreco valor={precos.cafe} className="text-xl" />
          </div>
        </Reveal>
        <ListaDeItens itens={cafeDaManha} />
      </section>

      {/* Lanches */}
      <section id="lanches" className="scroll-mt-32 bg-muted/60 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <h2 className="font-display text-3xl font-black sm:text-5xl">Nossos Lanches</h2>
          </Reveal>
          <ListaDeItens itens={lanches} />
          <Reveal delay={150}>
            <a
              href={PEDIDO_WHATS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-accent underline-offset-4 hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Consulte os valores pelo WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      {/* Almoço */}
      <section id="almoco" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <h2 className="font-display text-3xl font-black sm:text-5xl">Almoço</h2>
            <SeloPreco valor={precos.almoco} className="text-xl" />
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {almocoGrupos.map((g, i) => (
            <Reveal key={g.titulo} delay={i * 90} className="h-full">
              <article className="h-full rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-ink"
                    style={{ background: "var(--gradient-heat)" }}
                  >
                    <g.icone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-black">{g.titulo}</h3>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {g.itens.map((item) => (
                    <li
                      key={item}
                      className="border-b border-border/70 pb-2.5 text-[0.95rem] last:border-b-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Marmitas */}
      <section id="marmitas" className="scroll-mt-32 bg-ink py-16 text-background sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1fr_auto]">
          <Reveal>
            <h2 className="font-display text-3xl font-black sm:text-5xl">Nossas Marmitas</h2>
            <p className="mt-6 font-display text-lg font-bold text-background/80">A partir de</p>
            <p className="heat-text font-display text-6xl font-black leading-none sm:text-8xl">
              {precos.marmitaAPartirDe}
            </p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-background/85">
              Direito a duas opções de carne.
            </p>
          </Reveal>
          <Reveal delay={150} className="justify-self-center">
            <div
              aria-hidden="true"
              className="animate-float-slow flex h-44 w-44 items-center justify-center rounded-full text-ink sm:h-56 sm:w-56"
              style={{ background: "var(--gradient-heat)", boxShadow: "var(--glow-warm)" }}
            >
              <MarmitaIcon className="h-20 w-20 sm:h-28 sm:w-28" strokeWidth={1.5} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Janta */}
      <section id="janta" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <h2 className="font-display text-3xl font-black sm:text-5xl">Janta</h2>
            <SeloPreco valor={precos.janta} className="text-xl" />
          </div>
          <a
            href={PEDIDO_WHATS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent underline-offset-4 hover:underline"
          >
            <Moon className="h-4 w-4" aria-hidden="true" />
            Consulte as opções da janta pelo WhatsApp
          </a>
        </Reveal>
      </section>

      {/* Delivery e pedidos */}
      <section className="py-16 sm:py-24" style={{ background: "var(--gradient-heat)" }}>
        <div className="mx-auto max-w-3xl px-4 text-center text-ink">
          <Reveal>
            <h2 className="font-display text-3xl font-black sm:text-5xl">
              Gostou do nosso cardápio? Faça seu pedido!
            </h2>
            <ul className="mx-auto mt-8 inline-flex flex-col gap-3 text-left font-semibold">
              <li className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Atendimento via WhatsApp: {PEDIDO_TELEFONE}
              </li>
              <li className="flex items-center gap-3">
                <Truck className="h-5 w-5 shrink-0" aria-hidden="true" />
                Serviço de delivery disponível
              </li>
            </ul>
            <div className="mt-10">
              <a
                href={PEDIDO_WHATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shine inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-display text-base font-black text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Fazer pedido pelo WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
