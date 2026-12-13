const STEPS = [{"n": "01", "t": "Analisi", "h": "Assessment dei processi documentali", "p": "Mappiamo flussi, sorgenti dati, regole di business e vincoli normativi per individuare inefficienze, rischi e margini di ottimizzazione.", "items": ["Assessment AS-IS e disegno TO-BE", "Valutazione e selezione della piattaforma CCM", "Roadmap, stime e piano di progetto"]}, {"n": "02", "t": "Architettura", "h": "Disegno della soluzione", "p": "Definiamo l’architettura applicativa e di integrazione, on premise, cloud o ibrida, nel rispetto dei requisiti di sicurezza, scalabilità e continuità operativa.", "items": ["Architetture on premise, cloud o ibride", "Integrazione con SAP, Oracle, Salesforce e sistemi custom", "Strategie di migrazione da piattaforme legacy"]}, {"n": "03", "t": "Delivery", "h": "Sviluppo, collaudo e messa in produzione", "p": "Sviluppiamo template, regole di composizione e flussi di distribuzione con metodologia agile, fino al rilascio in produzione su volumi massivi.", "items": ["Template dinamici e composizione guidata", "Firma digitale e distribuzione multicanale", "Test di carico e go-live su volumi massivi"]}, {"n": "04", "t": "Operation", "h": "Gestione e monitoraggio continuo", "p": "Garantiamo l’operatività dei processi: predisposizione dei dati in input, schedulazione, controllo delle performance e intervento sui fault, con SLA tracciati e misurati.", "items": ["Presidio H12 o H24", "Tracking e misurazione degli SLA con TRM", "Archiviazione e conservazione digitale con SAC"]}];
const SECTORS = [{"name": "Banche", "problem": "Estratti conto, rendicontazioni e comunicazioni obbligatorie: volumi elevati, requisiti di trasparenza e piena tracciabilità.", "what": "Integrazione della piattaforma CCM con core banking e sistemi di rendicontazione, composizione massiva, firma digitale e conservazione a norma.", "clients": "Intesa Sanpaolo"}, {"name": "Assicurazioni", "problem": "Polizze, quietanze, avvisi di scadenza e comunicazioni di sinistro: documenti altamente personalizzati e soggetti a normativa di settore.", "what": "Template dinamici collegati ai sistemi di portafoglio, documenti interattivi per rinnovi e sinistri, video personalizzati e distribuzione multicanale tracciata.", "clients": "Reale Mutua"}, {"name": "Energia e utility", "problem": "La fattura è il punto di contatto più frequente con il cliente: milioni di documenti per ciclo, finestre di produzione strette, obblighi regolatori.", "what": "Integrazione con billing e CRM, composizione e distribuzione massiva multicanale, monitoraggio degli SLA di produzione e recapito con TRM.", "clients": "Enel, Plenitude"}, {"name": "Pubblica Amministrazione", "problem": "Comunicazioni ai cittadini verificabili, accessibili e conformi, spesso in contesti di emergenza.", "what": "Integrazione con i gestionali dell’ente, notifiche digitali tracciate, generazione automatica di ordinanze e gestione delle emergenze con MoniOps.", "clients": "[Enti da citare]"}];
const TAB_ON = "text-align: left; padding: 18px 20px; border-radius: 14px; border: 2px solid #026563; background: #026563; color: #FFFFFF; cursor: pointer; font-family: inherit;", TAB_OFF = "text-align: left; padding: 18px 20px; border-radius: 14px; border: 2px solid #CBDDDA; background: #FFFFFF; color: #0B2523; cursor: pointer; font-family: inherit;", PILL_ON = "padding: 12px 22px; border-radius: 999px; border: 0; background: #026563; color: #FFFFFF; font: inherit; font-weight: 600; font-size: 15px; cursor: pointer;", PILL_OFF = "padding: 12px 22px; border-radius: 999px; border: 1px solid #CBDDDA; background: #FFFFFF; color: #026563; font: inherit; font-weight: 600; font-size: 15px; cursor: pointer;";

// menu su telefono
const topBar = document.querySelector('.top');
const burger = document.querySelector('.burger');
if (topBar && burger) {
  burger.addEventListener('click', () => {
    const open = topBar.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
    topBar.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
  }));
}

// fasi del metodo
const stepItems = document.getElementById('stepItems');
const itemTpl = stepItems ? stepItems.firstElementChild.cloneNode(true) : null;
document.querySelectorAll('[data-step]').forEach(btn => btn.addEventListener('click', () => {
  const i = +btn.dataset.step, s = STEPS[i];
  document.querySelectorAll('[data-step]').forEach(b => {
    const on = b === btn;
    b.setAttribute('aria-selected', on);
    b.style.cssText = 'box-sizing: border-box; ' + (on ? TAB_ON : TAB_OFF);
  });
  document.getElementById('stepH').textContent = s.h;
  document.getElementById('stepP').textContent = s.p;
  stepItems.replaceChildren(...s.items.map(t => {
    const n = itemTpl.cloneNode(true); n.querySelector('span').textContent = t; return n;
  }));
}));

// documento tradizionale / dinamico
const bubble = document.querySelector('.toggle-bubble');
document.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
  const mode = btn.dataset.mode;
  bubble.classList.toggle('dx', mode === 'dopo');
  document.querySelectorAll('[data-mode]').forEach(b => { b.style.color = b === btn ? '#FFFFFF' : '#026563'; });
  document.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== mode; });
}));

// settori
document.querySelectorAll('[data-sector]').forEach(btn => btn.addEventListener('click', () => {
  const s = SECTORS[+btn.dataset.sector];
  document.querySelectorAll('[data-sector]').forEach(b => {
    const on = b === btn;
    b.setAttribute('aria-selected', on);
    b.style.cssText = 'box-sizing: border-box; ' + (on ? PILL_ON : PILL_OFF);
  });
  document.getElementById('secProblem').textContent = s.problem;
  document.getElementById('secWhat').textContent = s.what;
  document.getElementById('secClients').textContent = s.clients;
}));
