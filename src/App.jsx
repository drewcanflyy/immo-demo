import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, BellRing, Check, CheckCheck, ClipboardList, Clock, Flame, Inbox,
  MapPin, Play, RotateCcw, Send, Smartphone, Snowflake, Sun, UserRound,
} from 'lucide-react';
import { AGENCIES, BUDGETS, SAMPLE_LEADS, ZONE_MATCH, fmtPrice } from './data';

const GENERIC = {
  ...AGENCIES.guyhoquet,
  slug: 'generic', name: 'Votre agence', short: 'votre agence', initials: 'AG',
  owner: 'votre conseiller', ownerLabel: 'à votre conseiller', portfolio: 'vos biens',
};

function agencyFromHash() {
  const key = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return AGENCIES[key] || GENERIC;
}

const now = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function buildSteps(a, agency) {
  const steps = [
    { key: 'projet', label: 'Projet', q: `Bonjour 👋 Bienvenue chez ${agency.short}. Je vous aide à trouver le bon bien. Vous souhaitez…`, options: ['Acheter', 'Louer', 'Vendre mon bien'] },
    { key: 'type', label: 'Type de bien', q: 'Quel type de bien ?', options: ['Appartement', 'Villa', 'Bureau / local'] },
    { key: 'zone', label: 'Quartier', q: 'Dans quel quartier ?', options: agency.zones },
  ];
  if (a.projet && a.projet !== 'Vendre mon bien') {
    const deal = a.projet === 'Louer' ? 'location' : 'achat';
    steps.push({ key: 'budget', label: 'Budget', q: 'Quel est votre budget ?', options: BUDGETS[deal].map((b) => b.label) });
  }
  steps.push({ key: 'delai', label: 'Délai', q: a.projet === 'Vendre mon bien' ? 'Vous souhaitez vendre…' : 'Pour quand ?', options: ['Dès que possible', 'Dans les 3 mois', 'Je me renseigne'] });
  if (a.projet === 'Acheter') {
    steps.push({ key: 'financement', label: 'Financement', q: 'Et pour le financement ?', options: ['Crédit déjà accordé', 'Crédit à demander', 'Paiement comptant'] });
  }
  steps.push({ key: 'nom', label: 'Prénom', q: `Dernière question : votre prénom, pour que ${agency.owner} vous rappelle ?`, options: ['Yassine', 'Salma', 'Omar'] });
  return steps;
}

function scoreOf(a) {
  if (!a.delai) return null;
  if (a.delai === 'Je me renseigne') return 'Froid';
  const solid = a.projet !== 'Acheter' || ['Crédit déjà accordé', 'Paiement comptant'].includes(a.financement);
  return a.delai === 'Dès que possible' && solid ? 'Chaud' : 'Tiède';
}

function matchListings(a, agency) {
  if (!a.projet || a.projet === 'Vendre mon bien') return [];
  const deal = a.projet === 'Louer' ? 'location' : 'achat';
  const range = BUDGETS[deal].find((b) => b.label === a.budget);
  const zones = ZONE_MATCH[a.zone] || [];
  return agency.listings
    .filter((l) => l.deal === deal)
    .map((l) => {
      let s = 0;
      if (l.type === a.type) s += 4;
      if (zones.includes(l.zone)) s += 2;
      if (range && l.price >= range.min && l.price <= range.max) s += 3;
      return { l, s };
    })
    .filter((x) => x.s >= 3)
    .sort((x, y) => y.s - x.s)
    .slice(0, 2)
    .map((x) => x.l);
}

const AUTOPLAY = { projet: 'Acheter', type: 'Appartement', zone: null, budget: '1,5 à 3 M DH', delai: 'Dès que possible', financement: 'Crédit déjà accordé', nom: 'Salma' };

const SCORE_META = {
  Chaud: { icon: Flame, cls: 'hot', hint: 'Prêt à visiter : à rappeler en priorité' },
  Tiède: { icon: Sun, cls: 'warm', hint: 'Projet réel, à suivre cette semaine' },
  Froid: { icon: Snowflake, cls: 'cold', hint: 'Se renseigne : relance automatique' },
};

export default function App() {
  const [agency, setAgency] = useState(agencyFromHash);
  useEffect(() => {
    const onHash = () => setAgency(agencyFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    document.title = `Assistant prospects · ${agency.name}`;
    document.documentElement.style.setProperty('--brand', agency.accent);
  }, [agency]);

  return (
    <>
      <div className="demo-strip">Démo préparée par Souhail pour <strong>{agency.name}</strong></div>
      <header className="top shell">
        <div className="brand">
          <span className="mark" aria-hidden="true">{agency.initials}</span>
          <span>{agency.name}</span>
        </div>
        <span className="top-tag">Assistant prospects WhatsApp</span>
      </header>

      <main>
        <section className="hero shell">
          <p className="eyebrow">{agency.portfolio} · Casablanca</p>
          <h1>Chaque nouveau prospect reçoit une réponse en quelques secondes. Même à 23h.</h1>
          <p className="lead">
            L'assistant répond sur WhatsApp, demande le projet, le quartier, le budget et le délai, propose les biens qui correspondent, puis envoie une fiche claire {agency.ownerLabel}.
          </p>
          <a className="scroll-cue" href="#demo">Essayez-le : vous êtes le prospect <ArrowDown size={16} /></a>
        </section>

        <Demo key={agency.slug} agency={agency} />
        <Benefits agency={agency} />
        <Setup agency={agency} />

        <section className="closing shell">
          <h2>On le branche sur votre numéro, vous gardez la main.</h2>
          <p>
            L'assistant ne remplace pas {agency.owner === 'Zahra' ? 'votre contact personnel' : 'vos conseillers'} : il fait le premier tri pour que chaque appel serve à quelque chose. Intéressé ? Répondez simplement à Souhail sur WhatsApp.
          </p>
        </section>
      </main>

      <footer className="foot shell">
        <span>Démo réalisée par Souhail pour {agency.name}.</span>
        <span>Prospects fictifs · {agency.listingsNote}</span>
      </footer>
    </>
  );
}

function Demo({ agency }) {
  const [answers, setAnswers] = useState({});
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [replyMs, setReplyMs] = useState(null);
  const runId = useRef(0);
  const chatRef = useRef(null);

  const steps = useMemo(() => buildSteps(answers, agency), [answers, agency]);
  const current = steps.find((s) => !(s.key in answers));
  const score = scoreOf(answers);
  const matches = useMemo(() => matchListings(answers, agency), [answers, agency]);

  const botSay = async (text, extra = {}, id = runId.current) => {
    setTyping(true);
    await sleep(prefersReducedMotion() ? 150 : 650 + Math.min(text.length * 6, 600));
    if (id !== runId.current) return false;
    setTyping(false);
    setMessages((m) => [...m, { from: 'bot', text, time: now(), ...extra }]);
    return true;
  };

  // Premier message
  useEffect(() => {
    const id = ++runId.current;
    (async () => {
      await sleep(300);
      if (id !== runId.current) return;
      setMessages([{ from: 'user', text: 'Bonjour, je cherche un bien, vous pouvez m\'aider ?', time: now() }]);
      const t0 = Date.now();
      if (await botSay(buildSteps({}, agency)[0].q, {}, id)) setReplyMs(Date.now() - t0);
    })();
    return () => { runId.current++; };
  }, [agency]);

  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [messages, typing]);

  const answer = async (value, id = runId.current) => {
    if (!current || busy) return;
    setBusy(true);
    const next = { ...answers, [current.key]: value };
    setAnswers(next);
    setMessages((m) => [...m, { from: 'user', text: value, time: now() }]);
    const nextSteps = buildSteps(next, agency);
    const following = nextSteps.find((s) => !(s.key in next));
    if (following) {
      await botSay(following.q, {}, id);
    } else {
      const found = matchListings(next, agency);
      if (next.projet === 'Vendre mon bien') {
        await botSay(`Merci ${next.nom}. ${cap(agency.owner)} vous contacte aujourd'hui pour une estimation gratuite de votre bien.`, {}, id);
      } else if (found.length) {
        await botSay(`Merci ${next.nom}, voici ${found.length > 1 ? 'deux biens' : 'un bien'} qui correspond${found.length > 1 ? 'ent' : ''} à votre recherche :`, { listings: found }, id);
        await botSay(`${cap(agency.owner)} a reçu votre demande et vous rappelle aujourd'hui pour organiser une visite.`, {}, id);
      } else {
        await botSay(`Merci ${next.nom}. Je n'ai pas de bien exact en ligne pour ces critères, mais ${agency.owner} a reçu votre demande et vous rappelle avec des biens hors annonces.`, {}, id);
      }
      if (id === runId.current) setDone(true);
    }
    setBusy(false);
  };

  const reset = () => {
    runId.current++;
    setAnswers({}); setMessages([]); setDone(false); setBusy(false); setTyping(false); setReplyMs(null);
    const id = ++runId.current;
    (async () => {
      await sleep(200);
      if (id !== runId.current) return;
      setMessages([{ from: 'user', text: 'Bonjour, je cherche un bien, vous pouvez m\'aider ?', time: now() }]);
      const t0 = Date.now();
      if (await botSay(buildSteps({}, agency)[0].q, {}, id)) setReplyMs(Date.now() - t0);
    })();
  };

  const autoplay = async () => {
    reset();
    const id = runId.current;
    await sleep(prefersReducedMotion() ? 400 : 1800);
    let a = {};
    for (let i = 0; i < 8; i++) {
      if (id !== runId.current) return;
      const s = buildSteps(a, agency).find((st) => !(st.key in a));
      if (!s) break;
      const pick = s.key === 'zone' ? agency.zones[0] : AUTOPLAY[s.key] && s.options.includes(AUTOPLAY[s.key]) ? AUTOPLAY[s.key] : s.options[0];
      a = { ...a, [s.key]: pick };
      await answerAs(pick, id);
      await sleep(prefersReducedMotion() ? 100 : 700);
    }
  };
  // answer() lit `answers` du rendu courant : pour l'autoplay on passe par une ref
  const answerRef = useRef(answer);
  answerRef.current = answer;
  const answerAs = (v, id) => answerRef.current(v, id);

  return (
    <section className="demo shell" id="demo" aria-label="Démonstration interactive">
      <div className="demo-bar">
        <p><Smartphone size={16} aria-hidden="true" /> Le téléphone montre ce que voit le prospect, la fiche ce que reçoit {agency.owner}.</p>
        <div className="demo-actions">
          <button type="button" className="ghost" onClick={autoplay}><Play size={15} /> Exemple automatique</button>
          <button type="button" className="ghost" onClick={reset}><RotateCcw size={15} /> Recommencer</button>
        </div>
      </div>

      <div className="demo-grid">
        {/* Téléphone */}
        <div className="phone" aria-label="Conversation WhatsApp simulée">
          <div className="phone-head">
            <span className="mark small" aria-hidden="true">{agency.initials}</span>
            <div>
              <strong>{agency.short}</strong>
              <span>{typing ? 'en train d\'écrire…' : 'en ligne'}</span>
            </div>
          </div>
          <div className="chat" ref={chatRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>
                <p>{m.text}</p>
                {m.listings && (
                  <div className="chat-listings">
                    {m.listings.map((l) => (
                      <div key={l.id} className="chat-listing">
                        <img src={l.image} alt={`${l.title}, ${l.zone}`} loading="lazy" />
                        <div>
                          <strong>{fmtPrice(l)}</strong>
                          <span>{l.title} · {l.area} m²</span>
                          <span><MapPin size={11} /> {l.zone}</span>
                          {l.sample && <em>exemple</em>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <span className="time">{m.time}{m.from === 'user' && <CheckCheck size={13} />}</span>
              </div>
            ))}
            {typing && <div className="bubble bot typing" aria-label="L'assistant écrit"><i /><i /><i /></div>}
          </div>
          <div className="replies">
            {!done && current && !typing && !busy && messages.length > 0 ? (
              current.options.map((o) => (
                <button key={o} type="button" onClick={() => answer(o)}>{o}</button>
              ))
            ) : done ? (
              <p className="replies-done"><Check size={15} /> Conversation terminée. <button type="button" onClick={reset}>Recommencer</button></p>
            ) : (
              <p className="replies-wait">…</p>
            )}
          </div>
          <div className="composer" aria-hidden="true"><span>Message</span><Send size={16} /></div>
        </div>

        {/* Fiche agent */}
        <div className="agent">
          <article className={`fiche ${done ? 'sent' : ''}`}>
            <header>
              <div>
                <p className="kicker"><ClipboardList size={14} /> Fiche prospect</p>
                <h3>{answers.nom || 'Nouveau prospect'}</h3>
              </div>
              {score && <ScoreBadge score={score} />}
            </header>
            <dl>
              {steps.filter((s) => s.key !== 'nom').map((s) => (
                <div key={s.key} className={s.key in answers ? 'filled' : ''}>
                  <dt>{s.label}</dt>
                  <dd>{answers[s.key] || <span className="pending">en attente</span>}</dd>
                </div>
              ))}
            </dl>
            {matches.length > 0 && (
              <p className="fiche-match">Biens proposés : {matches.map((l) => `${l.title} · ${l.zone} (${fmtPrice(l)})`).join(' ; ')}</p>
            )}
            <footer>
              <span><Clock size={13} /> Première réponse en {replyMs ? `${(replyMs / 1000).toFixed(1).replace('.', ',')} s` : '…'}</span>
              <span className={done ? 'ok' : ''}>
                {done ? <><BellRing size={13} /> Transmise {agency.ownerLabel} sur WhatsApp</> : 'Se remplit pendant la conversation'}
              </span>
            </footer>
          </article>

          <div className="pipeline">
            <h4><Inbox size={15} /> Prospects reçus <small>(les 3 du bas sont des exemples)</small></h4>
            <ul>
              {done && (
                <li className="new">
                  <LeadRow lead={{ name: answers.nom, projet: answers.projet, type: answers.type, zone: answers.zone, budget: answers.budget || '—', score, status: 'Nouveau', when: `Aujourd'hui ${now()}` }} />
                </li>
              )}
              {SAMPLE_LEADS.map((l) => <li key={l.name}><LeadRow lead={l} /></li>)}
            </ul>
          </div>
        </div>
      </div>
      <p className="note">{agency.listingsNote}</p>
    </section>
  );
}

function ScoreBadge({ score }) {
  const meta = SCORE_META[score];
  const Icon = meta.icon;
  return (
    <span className={`score ${meta.cls}`} title={meta.hint}>
      <Icon size={14} aria-hidden="true" /> {score}
    </span>
  );
}

function LeadRow({ lead }) {
  return (
    <>
      <span className="who"><UserRound size={15} aria-hidden="true" /> {lead.name}</span>
      <span className="what">{lead.projet} · {lead.type} · {lead.zone}<small>{lead.budget}</small></span>
      {lead.score && <ScoreBadge score={lead.score} />}
      <span className="status">{lead.status}<small>{lead.when}</small></span>
    </>
  );
}

function Benefits({ agency }) {
  const items = [
    { icon: Clock, title: 'Réponse immédiate, 24h/24', copy: 'Le prospect qui écrit le soir ou le week-end a une réponse tout de suite, avant d\'aller voir une autre agence.' },
    { icon: ClipboardList, title: 'Une fiche avant le premier appel', copy: `Projet, quartier, budget, délai, financement : ${agency.owner} sait qui rappeler en premier et quoi proposer.` },
    { icon: BellRing, title: 'Plus de prospects oubliés', copy: 'Ceux qui ne répondent plus sont relancés automatiquement à J+1 et J+3, avec un message poli.' },
  ];
  return (
    <section className="benefits shell" aria-labelledby="benefits-title">
      <h2 id="benefits-title">Ce que ça change pour {agency.owner === 'Zahra' ? 'vous' : agency.short}.</h2>
      <div className="benefit-grid">
        {items.map(({ icon: Icon, title, copy }) => (
          <article key={title}>
            <Icon size={22} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Setup({ agency }) {
  const steps = [
    { n: '1', title: 'Votre numéro, inchangé', copy: 'L\'assistant répond depuis votre WhatsApp actuel. Vos clients ne voient aucune différence de numéro.' },
    { n: '2', title: 'Vos biens chargés', copy: `On importe ${agency.portfolio === 'vos biens' ? 'vos biens' : `vos ${agency.portfolio}`} pour qu'il propose les bonnes annonces.` },
    { n: '3', title: 'Vous reprenez quand vous voulez', copy: 'Dès que vous écrivez dans une conversation, l\'assistant se tait. Vous gardez la relation.' },
  ];
  return (
    <section className="setup shell" aria-labelledby="setup-title">
      <h2 id="setup-title">Comment ça s'installe.</h2>
      <ol>
        {steps.map((s) => (
          <li key={s.n}><span>{s.n}</span><div><h3>{s.title}</h3><p>{s.copy}</p></div></li>
        ))}
      </ol>
    </section>
  );
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
