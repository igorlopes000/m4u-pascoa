import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Sun, ShoppingBag, Gift, Check } from "lucide-react";
import hero from "@/assets/foto-hero-ovos.jpg";
import loja from "@/assets/foto-loja-pascoa.jpg";
import familia from "@/assets/foto-familia.jpg";
import fabrica from "@/assets/foto-fabrica.jpg";
import temporada from "@/assets/foto-temporada.jpg";
import principal from "@/assets/foto-principal.jpg";
import secundario from "@/assets/foto-secundario.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Páscoa mora perto — Market4U x Cacau Show 2027" },
      { name: "description", content: "Proposta Market4U x Cacau Show para a Páscoa 2027: presença do início do mês até o Domingo de Páscoa." },
      { property: "og:title", content: "A Páscoa mora perto — Market4U x Cacau Show" },
      { property: "og:description", content: "Páscoa 2027, de 01 a 28 de março. Pacotes Principal e Secundário." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});

function Bg({ src, overlay = "overlay-deep" }: { src: string; overlay?: string }) {
  return (
    <>
      <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className={`absolute inset-0 ${overlay}`} />
    </>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="relative z-10 flex h-full flex-col justify-center px-[140px] pb-[110px] pt-[90px]">{children}</div>;
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-5">
      {items.map((t) => (
        <li key={t} className="slide-body flex items-start gap-4">
          <Check className="mt-1 h-9 w-9 shrink-0 text-accent" strokeWidth={3} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const slides: ReactNode[] = [
  <>
    <Bg src={hero} />
    <Frame>
      <h1 className="slide-title-lg max-w-[1100px]">A Páscoa mora perto</h1>
      <p className="slide-subtitle mt-10 text-primary">Market4U x Cacau Show — Páscoa 2027 | 01 a 28 de março</p>
      <p className="slide-caption mt-8 text-muted-foreground italic">Tocar a vida das pessoas, compartilhando momentos especiais.</p>
    </Frame>
  </>,
  <>
    <Bg src={temporada} overlay="overlay-left" />
  <Frame>
    <h2 className="slide-title max-w-[1300px]">Do início do mês até o Domingo de Páscoa</h2>
    <div className="relative mt-28">
      <div className="absolute left-0 right-0 top-[22px] h-[4px] bg-primary" />
      <div className="relative grid grid-cols-3">
        {[["01/03", "Abertura"], ["26/03", "Sexta Santa"], ["28/03", "Páscoa"]].map(([d, l]) => (
          <div key={d}>
            <div className="h-12 w-12 rounded-full border-4 border-primary bg-background" />
            <p className="slide-title mt-8 text-primary">{d}</p>
            <p className="slide-body-lg mt-2">{l}</p>
          </div>
        ))}
      </div>
    </div>
    <p className="slide-body mt-24 text-muted-foreground">Temporada completa, com pico no feriadão de 26 a 28/03.</p>
  </Frame>
  </>,
  <>
    <Bg src={loja} overlay="overlay-left" />
    <Frame>
      <p className="slide-kicker text-primary">Tese central</p>
      <h2 className="slide-title-lg mt-6">A Páscoa mora perto</h2>
      <p className="slide-body-lg mt-8 max-w-[1100px]">O Market4U coloca o chocolate no caminho do shopper, da entrada no app ao momento da compra.</p>
      <div className="mt-16 grid max-w-[1500px] grid-cols-3 gap-8">
        {[["01", "Entrada no app", Sun], ["02", "Descoberta e escolha", Gift], ["03", "Compra perto da celebração", ShoppingBag]].map(([n, t, I]) => {
          const Icon = I as typeof Sun;
          return (
            <div key={n as string} className="min-h-[240px] rounded-3xl border-t-4 border-primary bg-card p-10">
              <div className="flex items-center justify-between">
                <span className="slide-title text-primary">{n as string}</span>
                <Icon className="h-12 w-12 text-accent" />
              </div>
              <p className="slide-body-lg mt-6 font-bold">{t as string}</p>
            </div>
          );
        })}
      </div>
    </Frame>
  </>,
  <>
    <Bg src={principal} overlay="overlay-left" />
  <Frame>
    <div className="grid grid-cols-[1fr_1.3fr] items-center gap-20">
      <div>
        <h2 className="slide-title">Principal — <span className="text-primary">R$ 200.000</span></h2>
        <p className="slide-subtitle mt-8 text-muted-foreground">Presença máxima até o último minuto</p>
      </div>
      <div className="rounded-3xl bg-cream p-14 text-cream-foreground">
        <List items={["Estar na abertura até o fim + exclusivo 26–28/03", "Aparecer 2x por dia na Home", "Escolher 10 produtos com Top 20", "Fechar no checkout exclusivo", "Estar nas 90 lojas 2x", "Chamar no push 3x/semana + exclusivo no pico"]} />
      </div>
    </div>
  </Frame>
  </>,
  <>
    <Bg src={secundario} overlay="overlay-left" />
  <Frame>
    <div className="grid grid-cols-[1fr_1.1fr] items-center gap-20">
      <div>
        <h2 className="slide-title">Secundário — <span className="text-primary">R$ 120.000</span></h2>
        <p className="slide-subtitle mt-8 text-muted-foreground">Presença qualificada na festa</p>
      </div>
      <div>
        <div className="rounded-3xl border-t-4 border-primary bg-card p-12">
          <List items={["Estar na abertura 01–25/03", "Aparecer 1x por dia na Home", "Escolher 10 produtos", "Estar nas 90 lojas 1x", "Chamar no push 1x/semana"]} />
        </div>
        <p className="slide-caption mt-6 text-muted-foreground">Nota: abertura e push pausam de 26 a 28/03.</p>
      </div>
    </div>
  </Frame>
  </>,
  <>
    <Bg src={familia} overlay="overlay-deep" />
    <div className="relative z-10 flex h-full flex-col items-center justify-center px-40 text-center">
      <h2 className="slide-title-lg max-w-[1500px]">Quem celebra até o fim, fica até o fim.</h2>
      <p className="slide-body mt-10 text-primary">26 a 28/03: abertura + push só do Principal</p>
    </div>
  </>,
  <Frame>
    <h2 className="slide-title">Investimento</h2>
    <div className="mt-16 grid grid-cols-2 gap-10">
      <div className="min-h-[340px] rounded-3xl border-4 border-primary bg-card p-14">
        <p className="slide-kicker text-primary">Principal</p>
        <p className="mt-6 text-[120px] font-extrabold leading-none text-primary">R$ 200.000</p>
        <p className="slide-body mt-6">Presença máxima até o último minuto</p>
      </div>
      <div className="min-h-[340px] rounded-3xl bg-card p-14">
        <p className="slide-kicker text-muted-foreground">Secundário</p>
        <p className="mt-6 text-[120px] font-extrabold leading-none">R$ 120.000</p>
        <p className="slide-body mt-6">Presença qualificada na festa</p>
      </div>
    </div>
  </Frame>,
  <>
    <Bg src={fabrica} overlay="overlay-left" />
    <Frame>
      <h2 className="slide-title-lg max-w-[1200px]">Vamos tocar a Páscoa juntos?</h2>
      <p className="slide-subtitle mt-8 text-primary">Transformar o ordinário em extraordinário</p>
      <div className="mt-14 flex gap-12">
        {["Escolha do pacote", "Envio de SKUs e criativos", "Go live 01/03"].map((t, i) => (
          <div key={t} className="flex items-center gap-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-[32px] font-extrabold text-primary-foreground">{i + 1}</span>
            <span className="slide-body font-bold">{t}</span>
          </div>
        ))}
      </div>
      <a href="mailto:?subject=Reservar%20encontro%20Páscoa%202027" className="slide-body-lg mt-16 inline-block self-start rounded-full bg-primary px-14 py-6 font-extrabold text-primary-foreground transition hover:brightness-110">
        Reservar encontro
      </a>
    </Frame>
  </>,
];

function Deck() {
  const [i, setI] = useState(0);
  const [scale, setScale] = useState(0.5);
  const box = useRef<HTMLDivElement>(null);
  const n = slides.length;
  const go = useCallback((d: number) => setI((v) => Math.min(n - 1, Math.max(0, v + d))), [n]);

  useEffect(() => {
    const fit = () => {
      const el = box.current;
      if (el) setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080));
    };
    fit();
    window.addEventListener("resize", fit);
    const key = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) go(1);
      if (["ArrowLeft", "PageUp"].includes(e.key)) go(-1);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("resize", fit); window.removeEventListener("keydown", key); };
  }, [go]);

  const touch = useRef(0);
  const pad = (x: number) => String(x).padStart(2, "0");

  return (
    <div ref={box} className="relative h-screen w-screen overflow-hidden bg-background"
      onTouchStart={(e) => (touch.current = (e.touches[0]?.clientX ?? 0))}
      onTouchEnd={(e) => { const dx = (e.changedTouches[0]?.clientX ?? 0) - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
      <div className="absolute left-1/2 top-1/2" style={{ width: 1920, height: 1080, marginLeft: -960, marginTop: -540, transform: `scale(${scale})` }}>
        <div key={i} className="slide-content fade-in bg-background">
          {slides[i]}
          <div className="slide-chrome absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-[140px] pb-10 text-muted-foreground">
            <span>Market4U x Cacau Show — Páscoa 2027</span>
            <span className="flex items-center gap-8">
              <span className="font-bold text-primary">{pad(i + 1)}/{pad(n)}</span>
              <span className="rounded-full border px-4 py-1 text-[16px] opacity-70">Market4U</span>
            </span>
          </div>
        </div>
      </div>
      <button aria-label="Anterior" onClick={() => go(-1)} disabled={i === 0} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-card/70 p-3 text-primary disabled:opacity-20"><ChevronLeft /></button>
      <button aria-label="Próximo" onClick={() => go(1)} disabled={i === n - 1} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-card/70 p-3 text-primary disabled:opacity-20"><ChevronRight /></button>
    </div>
  );
}
