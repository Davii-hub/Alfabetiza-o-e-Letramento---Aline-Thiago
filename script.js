(function () {
  'use strict';

  var WHATSAPP = '5519991002260';

  // Ano no rodapé
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Menu mobile
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function fecharMenu() {
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', function () {
    var aberto = nav.classList.toggle('open');
    burger.classList.toggle('open', aberto);
    burger.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', fecharMenu);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) fecharMenu();
  });

  // Sombra no header ao rolar
  var header = document.querySelector('.header');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Animação de entrada
  var itens = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { obs.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add('visible'); });
  }

  // Formulário -> WhatsApp
  var form = document.getElementById('form');
  var erro = document.getElementById('erro');

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();

    var nome = document.getElementById('nome').value.trim();
    var telefone = document.getElementById('telefone').value.trim();
    var crianca = document.getElementById('crianca').value.trim();
    var tipo = document.getElementById('tipo').value;
    var mensagem = document.getElementById('mensagem').value.trim();

    if (nome.length < 2) {
      erro.textContent = 'Por favor, informe seu nome.';
      document.getElementById('nome').focus();
      return;
    }
    if (telefone.replace(/\D/g, '').length < 10) {
      erro.textContent = 'Por favor, informe um telefone válido com DDD.';
      document.getElementById('telefone').focus();
      return;
    }
    erro.textContent = '';

    var linhas = [
      'Olá, Aline! Vim pelo site e gostaria de conversar.',
      '',
      '*Nome:* ' + nome,
      '*Telefone:* ' + telefone
    ];
    if (crianca) linhas.push('*Criança (idade/ano):* ' + crianca);
    linhas.push('*Atendimento:* ' + tipo);
    if (mensagem) linhas.push('*Mensagem:* ' + mensagem);

    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(linhas.join('\n'));
    window.open(url, '_blank', 'noopener');
    form.reset();
  });
})();