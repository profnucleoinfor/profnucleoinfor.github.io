(() => {
  'use strict';

  const tabs = [...document.querySelectorAll('[data-tab]')];
  const panels = {
    materiais: document.getElementById('painel-materiais'),
    treino: document.getElementById('painel-treino'),
    atalhos: document.getElementById('painel-atalhos'),
    desempenho: document.getElementById('painel-desempenho')
  };

  function activate(name, shouldFocus = false) {
    tabs.forEach(tab => {
      const isActive = tab.dataset.tab === name;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      const isActive = key === name;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });

    if (shouldFocus) {
      const activeTab = tabs.find(t => t.dataset.tab === name);
      activeTab?.focus();
    }

    if (name === 'desempenho') {
      window.dispatchEvent(new CustomEvent('nic:desempenho-aberto'));
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.dataset.tab));

    tab.addEventListener('keydown', e => {
      let nextIndex = index;

      if (e.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      e.preventDefault();
      activate(tabs[nextIndex].dataset.tab, true);
    });
  });

  // Botões de acesso rápido (revisão / prova)
  document.querySelectorAll('[data-acesso="revisao"]').forEach(btn => {
    btn.addEventListener('click', () => {
      // Lógica de liberação fica no core/curso.js
    });
  });

  // Ativa a aba inicial
  activate('materiais');
})();
