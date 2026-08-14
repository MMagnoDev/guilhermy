/**
 * script.js — Dr. Guilhermy Freitas | Saúde Mental
 * Comportamentos de scroll, navegação e modais interativos.
 */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------------
     1. SCROLL SUAVE PARA ÂNCORAS
  ---------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#sobre' || targetId === '#tratamentos') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ----------------------------------------------------------------
     2. GERENCIAMENTO DOS MODAIS INTERATIVOS
  ---------------------------------------------------------------- */
  const modalSobreTrigger = document.getElementById('btn-modal-sobre-trigger');
  const modalSobre        = document.getElementById('modal-sobre');
  const modalSobreClose   = document.getElementById('modal-sobre-close');

  const modalTratamentosTrigger = document.getElementById('btn-modal-tratamentos-trigger');
  const modalTratamentos        = document.getElementById('modal-tratamentos');
  const modalTratamentosClose   = document.getElementById('modal-tratamentos-close');

  // Abre Modal Sobre Mim
  if (modalSobreTrigger && modalSobre) {
    modalSobreTrigger.addEventListener('click', function () {
      modalSobre.classList.add('active');
      modalSobre.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Bloqueia scroll do body
    });
  }

  // Abre Modal Tratamentos
  if (modalTratamentosTrigger && modalTratamentos) {
    modalTratamentosTrigger.addEventListener('click', function () {
      modalTratamentos.classList.add('active');
      modalTratamentos.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Bloqueia scroll do body
    });
  }

  // Função para fechar qualquer modal
  function closeActiveModals() {
    const activeOverlays = document.querySelectorAll('.modal-overlay.active');
    activeOverlays.forEach(function (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = ''; // Libera scroll do body
  }

  // Fecha clicando no botão fechar (X)
  if (modalSobreClose) {
    modalSobreClose.addEventListener('click', closeActiveModals);
  }
  if (modalTratamentosClose) {
    modalTratamentosClose.addEventListener('click', closeActiveModals);
  }

  // Fecha clicando fora do modal (no overlay)
  window.addEventListener('click', function (e) {
    if (e.target.classList.contains('modal-overlay')) {
      closeActiveModals();
    }
  });

  // Fecha pressionando a tecla Esc
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      closeActiveModals();
    }
  });

});
