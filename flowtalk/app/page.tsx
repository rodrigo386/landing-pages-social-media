'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import Image from 'next/image';

/* ───────────────────── hooks ───────────────────── */

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    el.querySelectorAll('.reveal').forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);
  return ref;
}

function useCounter(selector: string) {
  useEffect(() => {
    const animate = (el: Element, target: number, duration = 1500) => {
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        (el as HTMLElement).textContent = String(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const t = parseInt((e.target as HTMLElement).dataset.target || '0');
            animate(e.target, t, 1800);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    document.querySelectorAll(selector).forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [selector]);
}

function useBars() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.setProperty('--bar-width', el.dataset.width + '%');
            el.classList.add('animate');
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.5 },
    );
    document.querySelectorAll('.s-results__bar-fill').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useChatAnimation() {
  useEffect(() => {
    const msgs = document.querySelectorAll('.chat-msg, .chat-typing');
    if (!msgs.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const all = e.target.closest('.chat-body')?.querySelectorAll('.chat-msg, .chat-typing');
            all?.forEach((msg, i) => {
              setTimeout(() => msg.classList.add('animate'), i * 600);
            });
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    obs.observe(msgs[0]);
    return () => obs.disconnect();
  }, []);
}

/* ───────────────────── page ───────────────────── */

const MARQUEE_ITEMS = [
  'Instagram', 'LinkedIn', 'TikTok', 'X / Twitter', 'Midjourney',
  'DALL·E', 'Runway', 'Sora', 'Hashtags', 'Conteúdo IA',
];

const FAQ_DATA = [
  { q: 'Para quais plataformas o SocialGen gera conteúdo?', a: 'Instagram, LinkedIn, TikTok e X (Twitter). Cada post é otimizado para o formato e algoritmo da plataforma.' },
  { q: 'Os prompts de imagem funcionam com qualquer ferramenta?', a: 'Sim. Geramos prompts compatíveis com Midjourney, DALL·E, Stable Diffusion e outras ferramentas de geração de imagem.' },
  { q: 'Como a IA mantém a identidade da minha marca?', a: 'Você configura tom de voz, paleta visual e guidelines. O SocialGen aplica em cada peça gerada automaticamente.' },
  { q: 'Posso gerar roteiros de vídeo?', a: 'Sim. Geramos scripts prontos para Runway, Sora e outras ferramentas de vídeo com IA, incluindo direção de cena.' },
  { q: 'Como funciona a análise competitiva?', a: 'O SocialGen analisa o posicionamento dos seus concorrentes e sugere diferenciais para destacar seu conteúdo.' },
];

export default function Home() {
  const pageRef = useReveal();
  useCounter('.s-stats__number[data-target]');
  useCounter('.s-results__number[data-target]');
  useBars();
  useChatAnimation();

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [stickyVisible, setStickyVisible] = useState(false);

  /* navbar */
  const navRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handler = () => {
      setStickyVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const toggleMobile = useCallback(() => {
    mobileRef.current?.classList.toggle('open');
    toggleRef.current?.classList.toggle('active');
  }, []);

  const closeMobile = useCallback(() => {
    mobileRef.current?.classList.remove('open');
    toggleRef.current?.classList.remove('active');
  }, []);

  const smoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: 'smooth' });
      closeMobile();
    }
  }, [closeMobile]);

  return (
    <div ref={pageRef}>
      {/* ═══════════ NAVBAR ═══════════ */}
      <nav className="s-nav" ref={navRef}>
        <div className="s-nav__inner">
          <a href="https://www.iagentics.com.br" className="s-nav__logo" target="_blank" rel="noopener">
            <Image src="/logo.webp" alt="IAgentics" width={120} height={24} className="s-nav__logo-img" priority />
            <span className="s-nav__logo-text">SocialGen</span>
          </a>
          <div className="s-nav__links">
            <a href="#contexto" onClick={(e) => smoothScroll(e, '#contexto')}>Contexto</a>
            <a href="#recursos" onClick={(e) => smoothScroll(e, '#recursos')}>Funcionalidades</a>
            <a href="#resultados" onClick={(e) => smoothScroll(e, '#resultados')}>Resultados</a>
            <a href="#faq" onClick={(e) => smoothScroll(e, '#faq')}>FAQ</a>
            <a href="#contato" className="s-nav__cta" onClick={(e) => smoothScroll(e, '#contato')}>Fale Conosco</a>
          </div>
          <button className="s-nav__toggle" ref={toggleRef} onClick={toggleMobile} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
        <div className="s-nav__mobile" ref={mobileRef}>
          <a href="#contexto" onClick={(e) => smoothScroll(e, '#contexto')}>Contexto</a>
          <a href="#recursos" onClick={(e) => smoothScroll(e, '#recursos')}>Funcionalidades</a>
          <a href="#resultados" onClick={(e) => smoothScroll(e, '#resultados')}>Resultados</a>
          <a href="#faq" onClick={(e) => smoothScroll(e, '#faq')}>FAQ</a>
          <a href="#contato" onClick={(e) => smoothScroll(e, '#contato')}>Fale Conosco</a>
        </div>
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <header className="s-hero">
        <div className="s-hero__content">
          <div className="s-hero__product reveal">SocialGen</div>
          <h1 className="s-hero__title reveal reveal--d1">
            Conteúdo profissional para{' '}
            <span className="accent-text">redes sociais</span>
            <br />
            com <span className="accent-text">IA</span> em um clique
          </h1>
          <p className="s-hero__subtitle reveal reveal--d1">
            Cria posts para Instagram, LinkedIn, TikTok e X — com posicionamento
            competitivo, hashtags estratégicas e prompts prontos para imagem e vídeo.
          </p>
          <div className="s-hero__actions reveal reveal--d2">
            <a href="#contato" className="btn btn--primary" onClick={(e) => smoothScroll(e, '#contato')}>
              Agendar Demo Gratuita
            </a>
            <a href="#recursos" className="btn btn--ghost" onClick={(e) => smoothScroll(e, '#recursos')}>
              Ver funcionalidades
            </a>
          </div>
        </div>

        <div className="s-hero__visual reveal reveal--d1">
          <div className="phone-mockup">
            <div className="phone-frame">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="chat-header">
                  <div className="chat-avatar">
                    <Image src="/simbolo_gradient.png" alt="IAgentics" width={18} height={18} />
                  </div>
                  <div>
                    <div className="chat-name">SocialGen</div>
                    <div className="chat-status">gerando conteúdo...</div>
                  </div>
                </div>
                <div className="chat-body">
                  <ChatMsg dir="in" delay={1}>
                    Crie um post sobre Black Friday para Instagram e LinkedIn
                  </ChatMsg>
                  <ChatMsg dir="out" delay={2}>
                    Pronto! Criei versões otimizadas para cada plataforma com hashtags
                    estratégicas e prompt Midjourney para o visual.
                  </ChatMsg>
                  <ChatMsg dir="in" delay={3}>
                    Gera também um roteiro de Reels sobre isso?
                  </ChatMsg>
                  <ChatMsg dir="out" delay={4}>
                    Feito! Roteiro de 30s com gancho, CTA e prompt Runway para o vídeo.
                    Tudo alinhado à sua identidade visual.
                  </ChatMsg>
                  <div className="chat-typing">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ═══════════ SHOWCASE ═══════════ */}
      <section className="s-showcase" id="showcase">
        <div className="container">
          <div className="s-showcase__header reveal">
            <div className="s-showcase__label">Exemplos Reais</div>
            <h2 className="s-showcase__title">
              Veja o que o <span className="accent-text">SocialGen</span> cria
            </h2>
            <p className="s-showcase__subtitle">
              Posts profissionais gerados por IA, prontos para publicar — cada um adaptado ao nicho e à plataforma.
            </p>
          </div>

          <div className="s-showcase__grid">
            {/* ── Instagram: Restaurante ── */}
            <div className="s-showcase__card reveal">
              <div className="s-showcase__platform">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                <span>Instagram &middot; Restaurante</span>
              </div>
              <div className="s-showcase__mockup">
                <div className="s-showcase__mockup-header">
                  <div className="s-showcase__mockup-avatar" />
                  <div>
                    <div className="s-showcase__mockup-user">alma.gastronomia</div>
                    <div className="s-showcase__mockup-loc">S&atilde;o Paulo, Brasil</div>
                  </div>
                  <div className="s-showcase__mockup-dots">&middot;&middot;&middot;</div>
                </div>
                <div className="s-showcase__mockup-img">
                  <Image src="/showcase-restaurante.png" alt="Post Instagram restaurante gerado pelo SocialGen" width={1080} height={1080} className="s-showcase__img" />
                </div>
                <div className="s-showcase__mockup-actions">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </div>
                <div className="s-showcase__mockup-likes">1.247 curtidas</div>
                <div className="s-showcase__mockup-caption"><strong>alma.gastronomia</strong> Sabores que contam hist&oacute;rias. Novo menu degusta&ccedil;&atilde;o dispon&iacute;vel...</div>
              </div>
            </div>

            {/* ── Instagram: Cosmético ── */}
            <div className="s-showcase__card reveal reveal--d1">
              <div className="s-showcase__platform">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                <span>Instagram &middot; Cosm&eacute;tico</span>
              </div>
              <div className="s-showcase__mockup">
                <div className="s-showcase__mockup-header">
                  <div className="s-showcase__mockup-avatar" />
                  <div>
                    <div className="s-showcase__mockup-user">lumiere.cosmetics</div>
                    <div className="s-showcase__mockup-loc">Rio de Janeiro, Brasil</div>
                  </div>
                  <div className="s-showcase__mockup-dots">&middot;&middot;&middot;</div>
                </div>
                <div className="s-showcase__mockup-img">
                  <Image src="/showcase-cosmetico.png" alt="Post Instagram cosmético gerado pelo SocialGen" width={1080} height={1080} className="s-showcase__img" />
                </div>
                <div className="s-showcase__mockup-actions">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </div>
                <div className="s-showcase__mockup-likes">2.891 curtidas</div>
                <div className="s-showcase__mockup-caption"><strong>lumiere.cosmetics</strong> Sua pele merece ci&ecirc;ncia de verdade. S&eacute;rum Vitamina C...</div>
              </div>
            </div>

            {/* ── LinkedIn: Clínica Médica ── */}
            <div className="s-showcase__card reveal reveal--d2">
              <div className="s-showcase__platform">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>LinkedIn &middot; Cl&iacute;nica M&eacute;dica</span>
              </div>
              <div className="s-showcase__mockup s-showcase__mockup--li">
                <div className="s-showcase__mockup-header">
                  <div className="s-showcase__mockup-avatar s-showcase__mockup-avatar--li" />
                  <div>
                    <div className="s-showcase__mockup-user">Cl&iacute;nica VidaPlena</div>
                    <div className="s-showcase__mockup-loc">2.340 seguidores</div>
                  </div>
                  <div className="s-showcase__mockup-dots">&middot;&middot;&middot;</div>
                </div>
                <div className="s-showcase__mockup-text">
                  Tecnologia e cuidado humano caminham juntos. Conhe&ccedil;a nosso centro de diagn&oacute;stico por imagem com IA...
                </div>
                <div className="s-showcase__mockup-img s-showcase__mockup-img--li">
                  <Image src="/showcase-clinica.png" alt="Post LinkedIn clínica médica gerado pelo SocialGen" width={940} height={788} className="s-showcase__img" />
                </div>
                <div className="s-showcase__mockup-reactions">
                  <div className="s-showcase__mockup-emojis">
                    <span>&#128077;</span><span>&#128161;</span><span>&#10084;&#65039;</span>
                  </div>
                  <span>324 rea&ccedil;&otilde;es &middot; 48 coment&aacute;rios</span>
                </div>
              </div>
            </div>

            {/* ── LinkedIn: Indústria Química (screenshot real) ── */}
            <div className="s-showcase__card reveal reveal--d3">
              <div className="s-showcase__platform">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>LinkedIn &middot; Ind&uacute;stria Qu&iacute;mica</span>
              </div>
              <div className="s-showcase__mockup s-showcase__mockup--li">
                <div className="s-showcase__mockup-header">
                  <div className="s-showcase__mockup-avatar s-showcase__mockup-avatar--li" />
                  <div>
                    <div className="s-showcase__mockup-user">Universal Chemical</div>
                    <div className="s-showcase__mockup-loc">4.821 seguidores</div>
                  </div>
                  <div className="s-showcase__mockup-dots">&middot;&middot;&middot;</div>
                </div>
                <div className="s-showcase__mockup-img s-showcase__mockup-img--screenshot">
                  <Image src="/showcase-quimica.png" alt="Post LinkedIn Universal Chemical - Dia Mundial da Água" width={640} height={720} className="s-showcase__img" />
                </div>
                <div className="s-showcase__mockup-reactions">
                  <div className="s-showcase__mockup-emojis">
                    <span>&#128077;</span><span>&#128167;</span><span>&#128154;</span>
                  </div>
                  <span>47 rea&ccedil;&otilde;es &middot; 12 coment&aacute;rios</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ MARQUEE ═══════════ */}
      <div className="s-marquee">
        <div className="s-marquee__track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="s-marquee__item">{item}</span>
          ))}
        </div>
      </div>

      {/* ═══════════ STATS ═══════════ */}
      <section className="s-stats">
        <div className="s-stats__inner">
          {[
            { target: 5, symbol: 'x', label: 'Mais conteúdo produzido' },
            { target: 80, symbol: '%', label: 'Redução de custo por post' },
            { target: 4, symbol: '', label: 'Plataformas atendidas' },
          ].map((s, i) => (
            <div key={i} className="s-stats__item reveal">
              <span className="s-stats__number" data-target={s.target}>0</span>
              <span className="s-stats__symbol">{s.symbol}</span>
              <div className="s-stats__label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ CONTEXTO ═══════════ */}
      <section className="s-context" id="contexto">
        <div className="container">
          <div className="s-context__header reveal">
            <div className="s-context__label">O Contexto</div>
            <h2 className="s-context__title">
              Por que <span className="accent-text">SocialGen</span>?
            </h2>
          </div>

          <div className="s-context__grid">
            <div className="s-context__main reveal reveal--d1">
              <h3>Por que redes sociais com IA?</h3>
              <p>
                Empresas precisam publicar conteúdo em <strong>múltiplas plataformas diariamente</strong>,
                cada uma com formato, tom e algoritmo diferentes. Fazer isso manualmente é caro,
                lento e inconsistente. A IA resolve isso em escala.
              </p>
            </div>
            <div className="s-context__side">
              <div className="s-context__side-card reveal reveal--d2">
                <h3>Por que conteúdo multi-plataforma?</h3>
                <p>
                  O que funciona no Instagram não funciona no LinkedIn. O SocialGen{' '}
                  <strong>adapta linguagem, formato e hashtags</strong> para cada rede,
                  maximizando alcance e engajamento em todas elas.
                </p>
              </div>
              <div className="s-context__side-card reveal reveal--d3">
                <h3>Por que SocialGen?</h3>
                <p>
                  Além de textos, gera <strong>prompts prontos para imagem e vídeo</strong>,
                  análise competitiva e mantém a identidade visual da sua marca em cada
                  peça — tudo em um único fluxo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PROBLEMA / SOLUÇÃO ═══════════ */}
      <section className="s-problem">
        <div className="s-problem__left reveal">
          <div className="s-problem__label">O Problema</div>
          <h2 className="s-problem__title">
            Sua equipe
            <br />
            enfrenta isso?
          </h2>
          <ul className="s-problem__list">
            <li>Horas para criar um único post profissional</li>
            <li>Conteúdo genérico que não diferencia a marca</li>
            <li>Dificuldade em manter consistência entre plataformas</li>
            <li>Custo alto com designers e redatores para cada peça</li>
          </ul>
        </div>

        <div className="s-problem__right reveal reveal--d1">
          <div className="s-problem__label s-problem__label--sol">A Solução</div>
          <h3>
            SocialGen resolve tudo isso com{' '}
            <span className="accent-text">um único agente de IA</span>
          </h3>
          <p>
            Conteúdo profissional para 4 plataformas em um clique — com hashtags
            estratégicas, prompts visuais e posicionamento competitivo. Mantém a
            identidade da sua marca e escala sem aumentar o time.
          </p>
          <a href="#contato" className="btn btn--primary" onClick={(e) => smoothScroll(e, '#contato')}>
            Quero uma demonstração
          </a>
        </div>
      </section>

      {/* ═══════════ FEATURES ═══════════ */}
      <section className="s-features" id="recursos">
        <div className="container">
          <div className="s-features__header reveal">
            <div className="s-features__label">Funcionalidades</div>
            <h2 className="s-features__title">
              O que o SocialGen faz pelo seu conteúdo
            </h2>
          </div>

          {FEATURES.map((f, i) => (
            <div
              key={i}
              className={`s-features__row${i % 2 === 1 ? ' s-features__row--reverse' : ''} reveal`}
            >
              <div className="s-features__num">{String(i + 1).padStart(2, '0')}</div>
              <div className="s-features__content">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ RESULTADOS ═══════════ */}
      <section className="s-results" id="resultados">
        <div className="container">
          <div className="s-results__header reveal">
            <div className="s-results__label-text">Resultados Reais</div>
            <h2 className="s-results__title">
              Números que falam por si
            </h2>
          </div>

          <div className="s-results__grid">
            <div className="s-results__hero reveal">
              <div>
                <span className="s-results__number" data-target={5}>0</span>
                <span className="s-results__symbol">x</span>
              </div>
              <p className="s-results__stat-label">Aumento na produção de conteúdo com SocialGen</p>
            </div>

            <div className="s-results__stack">
              <div className="s-results__card reveal reveal--d1">
                <div>
                  <span className="s-results__number" data-target={80}>0</span>
                  <span className="s-results__symbol">%</span>
                </div>
                <p className="s-results__stat-label">Redução no custo por post publicado</p>
                <div className="s-results__bar">
                  <div className="s-results__bar-fill" data-width={80} />
                </div>
              </div>
              <div className="s-results__card reveal reveal--d2">
                <div>
                  <span className="s-results__number" data-target={4}>0</span>
                  <span className="s-results__symbol"> redes</span>
                </div>
                <p className="s-results__stat-label">Conteúdo otimizado para cada plataforma simultaneamente</p>
                <div className="s-results__bar">
                  <div className="s-results__bar-fill" data-width={100} />
                </div>
              </div>
            </div>

            <p className="s-results__context reveal">Média entre empresas usando SocialGen em 2025</p>
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="s-testimonials">
        <div className="container">
          <div className="s-testimonials__grid">
            <div className="s-testimonials__item reveal">
              <span className="s-testimonials__deco">&ldquo;</span>
              <p className="s-testimonials__quote">
                Com o SocialGen, passamos de 8 posts por semana para mais de 40 —
                todos com qualidade profissional e alinhados à nossa marca.
              </p>
              <div className="s-testimonials__author">
                <strong>Carolina Mendes</strong> &mdash; Head de Marketing, NovaBrand
              </div>
            </div>
            <div className="s-testimonials__item reveal reveal--d1">
              <span className="s-testimonials__deco">&ldquo;</span>
              <p className="s-testimonials__quote">
                Os prompts de Midjourney que o SocialGen gera são incríveis. Eliminamos
                a necessidade de briefar designers para cada post.
              </p>
              <div className="s-testimonials__author">
                <strong>Rafael Lima</strong> &mdash; CEO, ContentLab
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="s-faq" id="faq">
        <div className="container">
          <div className="s-faq__header reveal">
            <div className="s-faq__label">Dúvidas Frequentes</div>
            <h2 className="s-faq__title">Perguntas e Respostas</h2>
          </div>
          <div className="s-faq__list">
            {FAQ_DATA.map((item, i) => (
              <div key={i} className={`s-faq__item${openFaq === i ? ' open' : ''}`}>
                <button
                  className="s-faq__trigger"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{item.q}</span>
                  <span className="s-faq__icon">+</span>
                </button>
                <div className="s-faq__answer">
                  <p>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CONTACT ═══════════ */}
      <section className="s-contact" id="contato">
        <div className="container">
          <div className="reveal">
            <div className="s-contact__label">Pronto para começar?</div>
            <h2 className="s-contact__title">
              Leve IA generativa para as suas{' '}
              <span className="accent-text">redes sociais</span>
            </h2>
            <p className="s-contact__subtitle">
              Agende uma demonstração gratuita e veja o SocialGen criando conteúdo
              profissional para o seu negócio.
            </p>
            <div className="s-contact__actions">
              <a
                href="https://wa.me/5511998974936?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20o%20SocialGen%21"
                className="btn btn--whatsapp"
                target="_blank"
                rel="noopener"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>Falar no WhatsApp</span>
              </a>
              <a href="mailto:rodrigo.costa@iagentics.com.br" className="btn btn--ghost">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7l-10 7L2 7" />
                </svg>
                <span>Enviar E-mail</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TRUST BAR ═══════════ */}
      <div className="s-trust">
        <div className="s-trust__inner">
          <span className="s-trust__item">Dados Criptografados</span>
          <span className="s-trust__sep">&middot;</span>
          <span className="s-trust__item">LGPD Compliant</span>
          <span className="s-trust__sep">&middot;</span>
          <span className="s-trust__item">99.9% Uptime</span>
          <span className="s-trust__sep">&middot;</span>
          <span className="s-trust__item">Suporte Humano</span>
        </div>
      </div>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="s-footer">
        <div className="container">
          <div className="s-footer__grid">
            <div className="s-footer__col">
              <div className="s-footer__brand">
                <Image src="/logo.webp" alt="IAgentics" width={100} height={20} className="s-footer__brand-img" />
                <span className="s-footer__brand-text">SocialGen</span>
              </div>
              <p className="s-footer__tagline">Conteúdo profissional para redes sociais com IA</p>
              <div className="s-footer__social">
                <a href="https://www.linkedin.com/company/iagentics" target="_blank" rel="noopener" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/iagentics" target="_blank" rel="noopener" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="s-footer__col">
              <h4>Produto</h4>
              <a href="#contexto" onClick={(e) => smoothScroll(e, '#contexto')}>Contexto</a>
              <a href="#recursos" onClick={(e) => smoothScroll(e, '#recursos')}>Funcionalidades</a>
              <a href="#resultados" onClick={(e) => smoothScroll(e, '#resultados')}>Resultados</a>
              <a href="#faq" onClick={(e) => smoothScroll(e, '#faq')}>FAQ</a>
            </div>
            <div className="s-footer__col">
              <h4>Contato</h4>
              <a href="mailto:rodrigo.costa@iagentics.com.br">rodrigo.costa@iagentics.com.br</a>
              <a href="tel:+5511998974936">(11) 99897-4936</a>
              <a href="https://wa.me/5511998974936" target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>

          <div className="s-footer__bottom">
            <p className="s-footer__copy">&copy; 2026 IAgentics &mdash; Soluções de IA. Todos os direitos reservados.</p>
            <div className="s-footer__legal">
              <a href="#">Política de Privacidade</a>
              <a href="#">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ═══════════ STICKY CTA ═══════════ */}
      <div className={`sticky-cta${stickyVisible ? ' visible' : ''}`}>
        <a href="#contato" className="btn btn--primary" onClick={(e) => smoothScroll(e, '#contato')}>
          Agendar Demo
        </a>
      </div>
    </div>
  );
}

/* ───────────────────── subcomponents ───────────────────── */

function ChatMsg({ dir, delay, children }: { dir: 'in' | 'out'; delay: number; children: React.ReactNode }) {
  return (
    <div className={`chat-msg chat-msg--${dir === 'in' ? 'incoming' : 'outgoing'} msg-${delay}`}>
      <p>{children}</p>
      <span className="chat-time">19:4{delay + 1}</span>
    </div>
  );
}

/* ───────────────────── data ───────────────────── */

const FEATURES = [
  {
    title: 'Posts Multi-Plataforma',
    desc: 'Conteúdo otimizado para Instagram, LinkedIn, TikTok e X em um clique. Cada post é adaptado ao formato, tom e algoritmo da plataforma para máximo alcance.',
  },
  {
    title: 'Hashtags Estratégicas',
    desc: 'Seleção inteligente de hashtags com base em tendências do momento e no nicho do seu negócio — aumentando descobribilidade e engajamento orgânico.',
  },
  {
    title: 'Prompts Midjourney / DALL·E',
    desc: 'Gera prompts prontos para criação de imagens profissionais alinhadas à identidade visual da sua marca. Basta colar na ferramenta e publicar.',
  },
  {
    title: 'Roteiros Runway / Sora',
    desc: 'Scripts completos para geração de vídeos com IA, incluindo direção de cena, narração e timing — prontos para produção imediata.',
  },
  {
    title: 'Posicionamento Competitivo',
    desc: 'Análise de concorrentes e sugestões de diferenciação no conteúdo. Descubra o que está funcionando no seu nicho e se destaque.',
  },
  {
    title: 'Identidade de Marca',
    desc: 'Tom de voz, paleta visual e guidelines mantidos em cada peça gerada. O SocialGen aprende a sua marca e aplica consistência em todo o conteúdo.',
  },
];
