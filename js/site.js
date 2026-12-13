(() => {
  'use strict';

  // menu su telefono e tablet
  const topBar = document.querySelector('.top');
  const burger = document.querySelector('.burger');
  const menuStretto = window.matchMedia('(max-width: 1080px)');

  const setMenu = (open, focusBurger) => {
    topBar.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    if (!open && focusBurger) burger.focus();
  };

  if (topBar && burger) {
    const aperto = () => topBar.classList.contains('open');
    burger.addEventListener('click', () => setMenu(!aperto()));
    topBar.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && aperto()) setMenu(false, true);
    });
    document.addEventListener('click', e => {
      if (aperto() && !topBar.contains(e.target)) setMenu(false);
    });
    topBar.addEventListener('focusout', e => {
      if (aperto() && e.relatedTarget && !topBar.contains(e.relatedTarget)) setMenu(false);
    });
    menuStretto.addEventListener('change', e => { if (!e.matches) setMenu(false); });
  }

  // schede (metodo e settori): i pannelli sono già nella pagina, qui si mostrano e nascondono
  const tabs = selector => {
    const list = [...document.querySelectorAll(selector)];
    if (!list.length) return;
    const panelOf = b => document.getElementById(b.getAttribute('aria-controls'));
    const select = (btn, focus) => {
      list.forEach(b => {
        const on = b === btn;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        const panel = panelOf(b);
        if (panel) panel.hidden = !on;
      });
      if (focus) btn.focus();
    };
    list.forEach((btn, i) => {
      btn.addEventListener('click', () => select(btn));
      btn.addEventListener('keydown', e => {
        const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        select(list[(k + list.length) % list.length], true);
      });
    });
    select(list.find(b => b.getAttribute('aria-selected') === 'true') || list[0]);
  };
  tabs('[data-step]');
  tabs('[data-sector]');

  // documento tradizionale / dinamico
  const bubble = document.querySelector('.toggle-bubble');
  const modi = [...document.querySelectorAll('[data-mode]')];
  modi.forEach(btn => btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    if (bubble) bubble.classList.toggle('dx', mode === 'dopo');
    modi.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    document.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== mode; });
  }));

  // moduli: finché non c'è un servizio di invio, niente invii a vuoto
  document.querySelectorAll('form[data-modulo]').forEach(form => {
    const stato = form.querySelector('.form-stato');
    form.addEventListener('submit', e => {
      if (form.getAttribute('action')) return;
      e.preventDefault();
      if (!stato) return;
      stato.hidden = false;
      stato.textContent = 'Grazie. Il modulo online non è ancora attivo: per ora chiamateci al +39 081 195 74 724 e vi rispondiamo subito.';
    });
  });
})();
