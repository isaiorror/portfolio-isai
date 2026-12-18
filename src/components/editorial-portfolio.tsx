import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Inter_Tight } from 'next/font/google';
import { Reveal } from '@/components/reveal';
import { HeroMotion } from '@/components/hero-motion';
import { OrbitReel } from '@/components/orbit-reel';
import { Video } from '@/components/editing-portfolio';
import type { MotionLeadContent } from '@/lib/motion-lead-content';

// Portafolio principal en estilo editorial (/es y /en): cada sección es una "lámina"
// con folio arriba, número de sección grande y titulares en mayúsculas.
// Colores de marca Jacaranda: morado #6B3FB8, ámbar #FFB627, crema #F3EFF7, tinta #0E0B12.
// Regla de marca: el texto morado solo va sobre fondo claro; en fondos oscuros o morados el acento es ámbar.
// Los textos viven en src/lib/motion-lead-content.tsx. Estilos en src/app/editorial.css.

const display = Inter_Tight({ subsets: ['latin'], variable: '--font-ed' });

type Tone = 'purple' | 'ink' | 'paper';

function Sheet({ id, tone, code, label, c, children, className = '' }: {
  id?: string; tone: Tone; code: string; label: string; c: MotionLeadContent; children: ReactNode; className?: string;
}) {
  return <section id={id} className={`ed-sheet ed-${tone} ${className}`}>
    <div className="ed-folio" aria-hidden="true">
      <span>Isaí Rodríguez Ortega<br />{c.ed.folio}</span>
      <span>{label}</span>
      <span>{code}</span>
    </div>
    {children}
  </section>;
}

// "01 / Campañas y redes" → ["01", "Campañas y redes"]
function split(eyebrow: string) {
  const [n, ...rest] = eyebrow.split(' / ');
  return [n, rest.join(' / ')] as const;
}

function Head({ eyebrow, a, b, summary }: { eyebrow: string; a: string; b: string; summary?: string }) {
  const [n, title] = split(eyebrow);
  return <Reveal className="ed-head">
    <span className="ed-num">{Number(n)}.0</span>
    <div>
      <h2 className="ed-h2">{title}</h2>
      <p className="ed-deck">{a} {b}</p>
      {summary && <p className="ed-summary">{summary}</p>}
    </div>
  </Reveal>;
}

function Table({ items }: { items: [string, string][] }) {
  return <div className="ed-table">{items.map(([title, copy], i) => <div key={title}>
    <span>{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p>
  </div>)}</div>;
}

export function EditorialPortfolio({ c }: { c: MotionLeadContent }) {
  const { t } = c;
  const name = ['Isaí', 'Rodríguez', 'Ortega'];
  return <main className={`ed ${display.variable}`} lang={c.lang}>
    <a href="#ml-motion" className="skip-link">{c.skip}</a>
    <header className="ed-header">
      <a href="#ml-top" className="ed-mark">IRO</a>
      <nav aria-label={c.navAria}><a href="#ml-campaigns">{c.nav.campaigns}</a><a href="#ml-lead">{c.nav.lead}</a><a href="#ml-field">{c.nav.field}</a><a href="#ml-motion">{c.nav.motion}</a><a href="#ml-tools">{c.nav.tools}</a><a href="#ml-contact">{c.nav.contact}</a></nav>
      <Link className="ed-lang" href={c.alt.href} hrefLang={c.lang === 'es' ? 'en' : 'es'} aria-label={c.alt.aria}>{c.alt.label}</Link>
      <a className="ed-btn" href={c.cv} download>{c.downloadCv} ↗</a>
    </header>

    {/* Portada */}
    <Sheet id="ml-top" tone="purple" code="0.0" label={c.lang === 'es' ? 'Portada' : 'Cover'} c={c} className="ed-cover">
      <div className="ed-cover-grid">
        <h1 className="ed-name"><span className="sr-only">{c.hero.srTitle}</span><span aria-hidden="true">{name.map((w) => <span key={w}>{w}</span>)}</span></h1>
        <div className="ed-big" aria-hidden="true">15<sup>+</sup></div>
        <p className="ed-big-label">{c.ed.yearsLabel}</p>
      </div>
      <div className="ed-cover-foot">
        <p className="ed-role">{c.ed.role}</p>
        <p className="ed-intro">{c.hero.intro}</p>
        <div className="ed-cover-actions"><a className="ed-btn" href={c.cv} download>{c.downloadCv}</a><p>{c.hero.availability}</p></div>
      </div>
    </Sheet>

    {/* Reel + métricas */}
    <Sheet tone="ink" code="0.1" label={c.ed.reel} c={c} className="ed-reel">
      <div className="ed-hero-video">
        <HeroMotion base={c.heroBase} pauseLabel={c.heroLabels.pause} playLabel={c.heroLabels.play} soundOnLabel={c.heroLabels.soundOn} soundOffLabel={c.heroLabels.soundOff} />
      </div>
      <div className="ed-metrics">
        <h2 className="ed-h2"><span className="ed-num-inline">0.2</span>{c.ed.metricsTitle}</h2>
        <dl>{c.ed.metrics.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        <ul className="ed-chips" aria-label={c.hero.toolsAria}>{c.hero.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      </div>
    </Sheet>

    {/* 01 Campañas */}
    <Sheet id="ml-campaigns" tone="paper" code="1.0" label={split(c.campaigns.eyebrow)[1]} c={c}>
      <Head eyebrow={c.campaigns.eyebrow} a={c.campaigns.titleA} b={c.campaigns.titleB} />
      <div className="ed-cases">
        <article id="hubwell" className="ed-case">
          <p className="ed-kicker">{t.hubwell.eyebrow}</p>
          <h3>{t.hubwell.titleA} {t.hubwell.titleB}</h3>
          <p>{t.hubwell.body} <a className="ed-link" href="https://www.instagram.com/hubwell.mx/reels/" target="_blank" rel="noreferrer">{t.hubwell.instagram}</a></p>
          <dl className="ed-facts">{t.hubwell.facts.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
          <ul className="ed-chips">{t.hubwell.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </article>
        <article className="ed-case">
          <p className="ed-kicker">{t.aalatam.eyebrow}</p>
          <h3>{t.aalatam.titleA} {t.aalatam.titleB}</h3>
          <p>{t.aalatam.body}</p>
          <dl className="ed-facts">{t.aalatam.facts.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
        </article>
      </div>
      <div className="ed-orbit"><OrbitReel items={[...['/hubwell-01.mp4', '/hubwell-02.mp4', '/hubwell_3.mov'].map((src, i) => ({ src, label: t.hubwell.labels[i] })), { src: '/AALATAM%20V4.mp4', label: t.aalatam.label }, { src: '/aro-aereo.mp4', label: c.campaigns.aroLabel, sub: c.campaigns.aroSub }]} aria={c.campaigns.orbitAria} labels={c.orbit} /></div>
    </Sheet>

    {/* 02 Coordinación */}
    <Sheet id="ml-lead" tone="ink" code="2.0" label={split(c.lead.eyebrow)[1]} c={c}>
      <Head eyebrow={c.lead.eyebrow} a={c.lead.titleA} b={c.lead.titleB} summary={c.lead.summary} />
      <div className="ed-split">
        <Video src="/tricaster_2_web.mp4" label={c.lead.videoLabel} t={t} />
        <div><h3 className="ed-h3">TV Azteca / CNP Jalisco</h3><p className="ed-kicker">{c.lead.dates}</p>
          <ul className="ed-list">{c.lead.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul></div>
      </div>
      <div className="ed-process">
        <p className="ed-kicker"><span className="ed-num-inline">2.4</span>{c.ed.processTitle} · {c.lead.workflowTitle}</p>
        <ol>{c.lead.workflow.map(([title, copy], i) => <li key={title}><span>{i + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol>
      </div>
    </Sheet>

    {/* 03 Campo */}
    <Sheet id="ml-field" tone="paper" code="3.0" label={split(c.field.eyebrow)[1]} c={c}>
      <Head eyebrow={c.field.eyebrow} a={c.field.titleA} b={c.field.titleB} />
      <article className="ed-split ed-field">
        <div className="ed-media"><Image src="/VARIAS%20CANCUN.jpeg" alt={t.tv.costaPhotoAlt} width={1000} height={700} /><Video src="/kantunilkin_2_web.mp4" label={t.tv.costaLabel} t={t} /></div>
        <div><p className="ed-kicker">{t.tv.costaEyebrow}</p><h3 className="ed-h3">{c.field.costaRole}</h3>{t.tv.costaBody.map((p) => <p key={p}>{p}</p>)}</div>
      </article>
      <article className="ed-split ed-field">
        <div className="ed-media"><Image src="/FOTO%20TLAJ.jpg" alt={t.tlajtoli.photoAlt} width={1000} height={700} /><Video src="/tlajtoali-video.mp4" label="Tlajtoli 2026 / Reel" t={t} /></div>
        <div><p className="ed-kicker">{c.field.tlajtoliEyebrow}</p><h3 className="ed-h3">{t.tlajtoli.heading}</h3><p>{t.tlajtoli.body}</p></div>
      </article>
      <p className="ed-kicker ed-sub"><span className="ed-num-inline">3.3</span>{c.field.shootTitle}</p>
      <Table items={c.field.shoot} />
    </Sheet>

    {/* 04 Motion */}
    <Sheet id="ml-motion" tone="purple" code="4.0" label={split(c.motion.eyebrow)[1]} c={c}>
      <Head eyebrow={c.motion.eyebrow} a={c.motion.titleA} b={c.motion.titleB} summary={c.motion.summary} />
      <div className="ed-duo"><Video src="/cortinilla-01.mp4" label={c.motion.labels[0]} t={t} /><Video src="/cortinilla-02.mp4" label={c.motion.labels[1]} t={t} /></div>
      <Table items={c.motion.skills} />
      <ul className="ed-chips">{['After Effects', 'Premiere Pro', 'Illustrator', 'Photoshop', 'Audition'].map((s) => <li key={s}>{s}</li>)}</ul>
    </Sheet>

    {/* 05 Corporativo */}
    <Sheet id="ml-corporate" tone="ink" code="5.0" label={split(c.corporate.eyebrow)[1]} c={c}>
      <Head eyebrow={c.corporate.eyebrow} a={c.corporate.titleA} b={c.corporate.titleB} summary={c.corporate.summary} />
      <div className="ed-orbit"><OrbitReel wide items={c.corporate.items.map((v) => ({ youtube: v.id, label: v.client, sub: `${v.kind} · ${v.role}` }))} aria={c.corporate.orbitAria} labels={c.orbit} /></div>
    </Sheet>

    {/* 06 Herramientas */}
    <Sheet id="ml-tools" tone="paper" code="6.0" label={split(c.tools.eyebrow)[1]} c={c}>
      <Head eyebrow={c.tools.eyebrow} a={c.tools.titleA} b={c.tools.titleB} />
      <Table items={c.tools.skills} />
      <article className="ed-split ed-field ed-ai"><Video src="/ia-accion.mp4" label={c.tools.ai.label} t={t} vertical /><div><p className="ed-kicker">{c.tools.ai.eyebrow}</p><h3 className="ed-h3">{c.tools.ai.title}</h3><p>{c.tools.ai.body}</p></div></article>
    </Sheet>

    {/* Contacto */}
    <footer id="ml-contact" className="ed-sheet ed-purple ed-contact">
      <div className="ed-folio" aria-hidden="true"><span>Isaí Rodríguez Ortega<br />{c.ed.folio}</span><span>{c.ed.contactKicker}</span><span>7.0</span></div>
      <div className="ed-contact-grid">
        <div className="ed-contact-details">
          <h3>Isaí Rodríguez Ortega</h3>
          <p>{c.contact.location}<br />{c.contact.availability}</p>
          <a href="mailto:orror.isai@outlook.com">orror.isai@outlook.com</a>
          <a href="https://www.linkedin.com/in/iro/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="ed-btn" href={c.cv} download>{c.downloadCv}</a>
        </div>
        <ul className="ed-places" aria-hidden="true"><li>Guadalajara</li><li>Zapopan</li><li>Cancún</li><li>Costa Maya</li></ul>
      </div>
      <h2 className="ed-giant">{c.contact.titleA}<br />{c.contact.titleB}</h2>
      <div className="ed-footline"><span>© {new Date().getFullYear()} IRO</span><Link href={c.alt.href} hrefLang={c.lang === 'es' ? 'en' : 'es'}>{c.alt.footer}</Link></div>
    </footer>
  </main>;
}
