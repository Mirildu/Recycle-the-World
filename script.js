const navToggle = document.getElementById('navToggle');
const mainNav   = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

const revealElements = document.querySelectorAll('.reveal, .reveal-delay');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,   
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll('.counter-num');

function animateCounter(el, target, duration = 1800) {
  const start   = performance.now();
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const value    = Math.round(easeOut(progress) * target);
    el.textContent = value;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      counters.forEach(counter => {
        const target = parseInt(counter.dataset.target, 10);
        animateCounter(counter, target);
      });
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const counterBar = document.querySelector('.counter-bar');
if (counterBar) counterObserver.observe(counterBar);

const questions = [
  {
    text: "Qual é o tempo médio de decomposição de um pneu de trator no solo?",
    options: [
      "Cerca de 10 anos",
      "Cerca de 50 anos",
      "Cerca de 200 anos",
      "Cerca de 600 anos"
    ],
    correct: 3,
    explanation: "Pneus de borracha sintética podem demorar até 600 anos para se decompor completamente — por isso o descarte correto é tão importante!"
  },
  {
    text: "Qual é a prática de aplicar carvão vegetal produzido a partir de biomassa ao solo para aumentar sua fertilidade por séculos?",
    options: [
      "Compostagem aeróbica",
      "Biochar (biocarvão)",
      "Vermicompostagem",
      "Calagem do solo"
    ],
    correct: 1,
    explanation: "O Biochar é uma técnica milenar que transforma resíduos de madeira e palha em carvão estável que melhora o solo por centenas de anos."
  },
  {
    text: "Quanto por cento de energia é economizado ao reciclar alumínio em comparação com produzir o metal do zero (bauxita)?",
    options: [
      "Cerca de 20%",
      "Cerca de 45%",
      "Cerca de 65%",
      "Até 95%"
    ],
    correct: 3,
    explanation: "Reciclar alumínio economiza até 95% da energia usada na extração e processamento da bauxita — um dos ganhos mais expressivos de toda a indústria de reciclagem."
  },
  {
    text: "O que deve ser feito com embalagens de agrotóxicos vazias no Brasil, de acordo com a legislação vigente?",
    options: [
      "Podem ser descartadas no lixo comum após lavagem",
      "Devem ser queimadas na propriedade rural",
      "Devem ser devolvidas ao ponto de venda ou central de recebimento",
      "Podem ser enterradas em área distante da lavoura"
    ],
    correct: 2,
    explanation: "A Lei 9.974/2000 e as normas da logística reversa obrigam a devolução das embalagens vazias nos postos de recebimento credenciados."
  },
  {
    text: "Qual é a 'regra dos 3 Rs' da sustentabilidade, na ordem correta de prioridade?",
    options: [
      "Reciclar, Reutilizar, Reduzir",
      "Reutilizar, Reduzir, Reciclar",
      "Reduzir, Reutilizar, Reciclar",
      "Reciclar, Reduzir, Reutilizar"
    ],
    correct: 2,
    explanation: "A hierarquia correta é: primeiro Reduzir o consumo, depois Reutilizar o que já existe e, por último, Reciclar o que não pode ser reutilizado."
  },
  {
    text: "O que é a 'logística reversa' no contexto da reciclagem agrícola?",
    options: [
      "Transportar produtos do campo para a cidade de forma reversa",
      "Sistema em que fabricantes e distribuidores são responsáveis por receber e dar destino correto aos resíduos de seus produtos",
      "Prática de inverter o plantio entre safras para recuperar o solo",
      "Processo de compostagem ao contrário, usando material industrial"
    ],
    correct: 1,
    explanation: "Logística reversa é o sistema legal que obriga fabricantes a criar canais para receber de volta produtos após seu uso, garantindo destino ambientalmente adequado."
  },
  {
    text: "Qual metal, frequentemente presente em fios elétricos e motores agrícolas, economiza 85% de energia quando reciclado?",
    options: [
      "Ferro",
      "Alumínio",
      "Cobre",
      "Chumbo"
    ],
    correct: 2,
    explanation: "O cobre é um dos metais mais valiosos para reciclagem. Além da economia de energia de 85%, ele pode ser reciclado infinitas vezes sem perder qualidade."
  },
  {
    text: "Quantos litros de água podem ser contaminados por apenas 1 litro de óleo de motor descartado de forma incorreta?",
    options: [
      "Até 100 litros",
      "Até 1.000 litros",
      "Até 1.000.000 litros",
      "Até 10.000.000 litros"
    ],
    correct: 2,
    explanation: "Um único litro de óleo pode contaminar até 1 milhão de litros de água, tornando-a imprópria para consumo humano e animal."
  },
  {
    text: "Qual é uma forma criativa e sustentável de reutilizar pneus velhos de trator na propriedade rural?",
    options: [
      "Usar como combustível em fogueiras",
      "Enterrar para criar barreiras de erosão e hortas verticais",
      "Jogar em rios para criar habitats para peixes",
      "Usar como lastro para aprofundar poços"
    ],
    correct: 1,
    explanation: "Pneus usados como hortas verticais ou barreiras contra erosão são exemplos de economia circular: transformam um resíduo problemático em recurso produtivo."
  },
  {
    text: "A Política Nacional de Resíduos Sólidos do Brasil (Lei 12.305/2010) estabelece que os resíduos têm uma hierarquia de prioridades. Qual item da lista abaixo NÃO faz parte dessa hierarquia?",
    options: [
      "Não geração e redução",
      "Reutilização e reciclagem",
      "Armazenamento permanente em aterros industriais",
      "Disposição final ambientalmente adequada"
    ],
    correct: 2,
    explanation: "A lei prioriza: não geração, redução, reutilização, reciclagem, tratamento e, por último, a disposição final adequada. Armazenamento permanente em aterros não é considerado uma meta desejável."
  }
];

const quizWrapper   = document.getElementById('quizWrapper');

const screenStart    = document.getElementById('quizStart');
const screenQuestion = document.getElementById('quizQuestion');
const screenResult   = document.getElementById('quizResult');

const btnStart   = document.getElementById('btnStart');
const btnNext    = document.getElementById('btnNext');
const btnRestart = document.getElementById('btnRestart');

const progressFill  = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const questionText  = document.getElementById('questionText');
const quizOptions   = document.getElementById('quizOptions');
const quizFeedback  = document.getElementById('quizFeedback');

const resultIcon  = document.getElementById('resultIcon');
const resultTitle = document.getElementById('resultTitle');
const resultDesc  = document.getElementById('resultDesc');
const resultScore = document.getElementById('resultScore');


let currentIndex = 0;
let score        = 0;
let answered     = false;

function showScreen(screenId) {
  [screenStart, screenQuestion, screenResult].forEach(s => {
    s.classList.add('hidden');
  });
  document.getElementById(screenId).classList.remove('hidden');
}

function startQuiz() {
  currentIndex = 0;
  score        = 0;
  answered     = false;
  showScreen('quizQuestion');
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];
  answered = false;

  const percent = (currentIndex / questions.length) * 100;
  progressFill.style.width  = percent + '%';
  progressLabel.textContent = `Pergunta ${currentIndex + 1} / ${questions.length}`;

  questionText.textContent = q.text;

  quizOptions.innerHTML = '';

  const letters = ['A', 'B', 'C', 'D'];

  q.options.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.className  = 'quiz-option';
    btn.innerHTML  = `<span class="option-letter">${letters[i]}</span>${option}`;
    btn.dataset.index = i;
    btn.addEventListener('click', handleAnswer);
    quizOptions.appendChild(btn);
  });

  quizFeedback.classList.add('hidden');
  quizFeedback.className = 'quiz-feedback hidden';
  quizFeedback.textContent = '';
  btnNext.classList.add('hidden');
}

function handleAnswer(e) {
  if (answered) return;
  answered = true;

  const chosenBtn   = e.currentTarget;
  const chosenIndex = parseInt(chosenBtn.dataset.index, 10);
  const q           = questions[currentIndex];
  const isCorrect   = chosenIndex === q.correct;

  if (isCorrect) score++;

  quizOptions.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct)   btn.classList.add('correct');
    if (i === chosenIndex && !isCorrect) btn.classList.add('wrong');
  });

  quizFeedback.classList.remove('hidden', 'correct-fb', 'wrong-fb');
  if (isCorrect) {
    quizFeedback.classList.add('correct-fb');
    quizFeedback.textContent = '✅ Correto! ' + q.explanation;
  } else {
    quizFeedback.classList.add('wrong-fb');
    quizFeedback.textContent = '❌ Errado. ' + q.explanation;
  }

  btnNext.classList.remove('hidden');
  btnNext.textContent = currentIndex + 1 >= questions.length
    ? 'Ver resultado 🎉'
    : 'Próxima pergunta →';
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult() {
  showScreen('quizResult');

  progressFill.style.width = '100%';

  let icon, title, desc;

  if (score <= 4) {
    icon  = '🌱';
    title = 'Iniciante Verde';
    desc  = `Você deu o primeiro passo! Com ${score} acertos, ainda há muito para aprender
sobre reciclagem e sustentabilidade rural. Continue explorando o site — cada
detalhe faz diferença para o nosso planeta.`;
  } else if (score <= 7) {
    icon  = '♻️';
    title = 'Consciente Ambiental';
    desc  = `Muito bem! Com ${score} acertos, você já tem bom conhecimento sobre
práticas sustentáveis no campo. Continue aprofundando esse conhecimento e
inspire outras pessoas ao seu redor.`;
  } else {
    icon  = '🌳';
    title = 'Guardião da Sustentabilidade';
    desc  = `Parabéns! Com ${score} acertos, você demonstra domínio sobre reciclagem
agrícola e preservação ambiental. Você é um verdadeiro guardião do planeta!
Compartilhe esse conhecimento com sua comunidade.`;
  }

  resultIcon.textContent  = icon;
  resultTitle.textContent = title;
  resultDesc.textContent  = desc;
  resultScore.textContent = `${score} / ${questions.length}`;
}

btnStart.addEventListener('click',   startQuiz);
btnNext.addEventListener('click',    nextQuestion);
btnRestart.addEventListener('click', startQuiz);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    const target   = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const headerH = document.querySelector('header').offsetHeight;
    const top     = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
