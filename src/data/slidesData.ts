export interface SlideMeta {
  id: number;
  shortTitle: string;
  sectionTab?: {
    roman: string;
    label: string;
  };
  teacherNotes: string[];
  answerSummary?: string[];
}

export interface VocabItem {
  letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  phrase: string;
  spanish: string;
  timeHint: string;
  bgTint: string;
}

export const SESSION_INFO = {
  institution: 'I.E. Simón Bolívar – Cusco',
  teacher: 'Rosa Huamán Lavilla',
  area: 'Inglés',
  cycle: 'Ciclo VII',
  grade: '3.° B – C',
  duration: '2 horas pedagógicas (90 min)',
  unitNumber: 'LEARNING UNIT N° 3',
  unitTitle: 'DESCRIBING: WHAT DO YOU DO?',
  sessionNumber: 'Session N° 21',
  sessionTitle: 'Present simple (My Daily Routine)',
  dateRange: '28-09 al 01-10-26',
  approach: 'Enfoque de identidad y valoración de la diversidad',
  purpose:
    'Diferenciar los adverbios de frecuencia en presente simple con oraciones propuestas y elaborar oraciones sobre su rutina diaria.',
  evidence:
    'Oraciones indicando una rutina en tiempo presente, negando rutinas que no tienen y con qué frecuencia las realizan (más un párrafo corto de 5–6 oraciones).',
  instrument: 'Lista de cotejo',
  competencies: [
    'Escribe textos cortos en inglés',
    'Se comunica oralmente en inglés como lengua extranjera',
    'Lee diversos tipos de textos en inglés',
  ],
};

export const VOCAB_ITEMS: VocabItem[] = [
  { letter: 'A', phrase: 'wake up', spanish: 'despertarse', timeHint: '6:00 am', bgTint: 'bg-amber-50' },
  { letter: 'B', phrase: 'get up', spanish: 'levantarse', timeHint: '6:10 am', bgTint: 'bg-sky-50' },
  { letter: 'C', phrase: 'have breakfast', spanish: 'desayunar', timeHint: '7:00 am', bgTint: 'bg-orange-50' },
  { letter: 'D', phrase: 'have lunch', spanish: 'almorzar', timeHint: '1:00 pm', bgTint: 'bg-emerald-50' },
  { letter: 'E', phrase: 'have dinner', spanish: 'cenar', timeHint: '7:30 pm', bgTint: 'bg-yellow-50' },
  { letter: 'F', phrase: 'play football', spanish: 'jugar fútbol', timeHint: 'Sundays', bgTint: 'bg-lime-50' },
  { letter: 'G', phrase: 'watch TV', spanish: 'ver televisión', timeHint: 'Every night', bgTint: 'bg-indigo-50' },
  { letter: 'H', phrase: 'study English', spanish: 'estudiar inglés', timeHint: 'Every day', bgTint: 'bg-rose-50' },
];

export const FREQUENCY_ADVERBS = [
  {
    word: 'Always',
    percent: 100,
    spanish: 'Siempre',
    color: '#22C55E',
    example: 'I always wake up at 6:00 am.',
  },
  {
    word: 'Usually',
    percent: 80,
    spanish: 'Casi siempre',
    color: '#84CC16',
    example: 'What time do you usually wake up?',
  },
  {
    word: 'Often',
    percent: 60,
    spanish: 'A menudo',
    color: '#EAB308',
    example: 'She often plays football on Sundays.',
  },
  {
    word: 'Sometimes',
    percent: 30,
    spanish: 'A veces',
    color: '#F97316',
    example: 'I sometimes wake up at 7:30.',
  },
  {
    word: 'Never',
    percent: 0,
    spanish: 'Nunca',
    color: '#EF4444',
    example: 'Mia never misses English class.',
  },
];

export interface DialogueBlankLine {
  id: string;
  speaker: 'Leo' | 'Mia';
  parts: Array<
    | { type: 'text'; value: string }
    | { type: 'blank'; blankId: string; accepted: string[]; displayAnswer: string; widthClass: string }
  >;
}

export const DIALOGUE_LINES: DialogueBlankLine[] = [
  {
    id: 'line-1',
    speaker: 'Leo',
    parts: [
      { type: 'text', value: 'Good morning, Mia! What time do you usually ' },
      { type: 'blank', blankId: 'b1', accepted: ['wake up'], displayAnswer: 'wake up', widthClass: 'w-28' },
      { type: 'text', value: '?' },
    ],
  },
  {
    id: 'line-2',
    speaker: 'Mia',
    parts: [
      { type: 'text', value: 'Hi, Leo! I always wake up at ' },
      { type: 'blank', blankId: 'b2', accepted: ['6:00 am', '6:00am', '6 am', '6:00 a.m.'], displayAnswer: '6:00 am', widthClass: 'w-24' },
      { type: 'text', value: ' and I ' },
      { type: 'blank', blankId: 'b3', accepted: ['have breakfast'], displayAnswer: 'have breakfast', widthClass: 'w-36' },
      { type: 'text', value: '. What about you?' },
    ],
  },
  {
    id: 'line-3',
    speaker: 'Leo',
    parts: [
      { type: 'text', value: 'I sometimes wake up at ' },
      { type: 'blank', blankId: 'b4', accepted: ['7:30', '7:30 am', '7:30 a.m.'], displayAnswer: '7:30', widthClass: 'w-20' },
      { type: 'text', value: ", so I don't " },
      { type: 'blank', blankId: 'b5', accepted: ['have breakfast'], displayAnswer: 'have breakfast', widthClass: 'w-36' },
      { type: 'text', value: ' at home. Do you ' },
      { type: 'blank', blankId: 'b6', accepted: ['play sports'], displayAnswer: 'play sports', widthClass: 'w-28' },
      { type: 'text', value: '?' },
    ],
  },
  {
    id: 'line-4',
    speaker: 'Mia',
    parts: [
      { type: 'text', value: 'Yes, I often ' },
      { type: 'blank', blankId: 'b7', accepted: ['play football'], displayAnswer: 'play football', widthClass: 'w-32' },
      { type: 'text', value: " on Sundays. My brother doesn't play sports; he " },
      { type: 'blank', blankId: 'b8', accepted: ['watches tv'], displayAnswer: 'watches TV', widthClass: 'w-32' },
      { type: 'text', value: ' every night.' },
    ],
  },
  {
    id: 'line-5',
    speaker: 'Leo',
    parts: [
      { type: 'text', value: 'How often do you ' },
      { type: 'blank', blankId: 'b9', accepted: ['study english'], displayAnswer: 'study English', widthClass: 'w-32' },
      { type: 'text', value: '?' },
    ],
  },
  {
    id: 'line-6',
    speaker: 'Mia',
    parts: [
      { type: 'text', value: 'I never miss ' },
      { type: 'blank', blankId: 'b10', accepted: ['english class'], displayAnswer: 'English class', widthClass: 'w-32' },
      { type: 'text', value: '. I practice every day. Now, what about you?' },
    ],
  },
];

export interface ComprehensionQuestion {
  letter: string;
  question: string;
  answer: string;
  accepted: string[];
}

export const COMPREHENSION_QUESTIONS: ComprehensionQuestion[] = [
  {
    letter: 'a',
    question: 'What time does Mia always wake up?',
    answer: 'She always wakes up at 6:00 am.',
    accepted: ['She always wakes up at 6:00 am.', 'Mia always wakes up at 6:00 am.', 'At 6:00 am.', '6:00 am'],
  },
  {
    letter: 'b',
    question: 'Does Leo have breakfast at home?',
    answer: "No, he doesn't. (He doesn't have breakfast at home.)",
    accepted: ["No, he doesn't.", 'No, he does not.', "He doesn't have breakfast at home."],
  },
  {
    letter: 'c',
    question: 'What does Mia often do on Sundays?',
    answer: 'She often plays football on Sundays.',
    accepted: ['She often plays football on Sundays.', 'Mia often plays football on Sundays.', 'Play football.'],
  },
  {
    letter: 'd',
    question: "What does Mia's brother do every night?",
    answer: 'He watches TV every night.',
    accepted: ['He watches TV every night.', 'Watches TV.'],
  },
  {
    letter: 'e',
    question: 'How often does Mia miss English class?',
    answer: 'She never misses English class.',
    accepted: ['She never misses English class.', 'Mia never misses English class.', 'Never.'],
  },
];

export interface PracticeVerbItem {
  num: number;
  before: string;
  prompt: string;
  after: string;
  answer: string;
  accepted: string[];
  ruleTip: string;
}

export const PRACTICE_VERBS: PracticeVerbItem[] = [
  {
    num: 1,
    before: 'I',
    prompt: '(play)',
    after: 'football on Sundays.',
    answer: 'play',
    accepted: ['play'],
    ruleTip: 'Con I, el verbo queda en forma base.',
  },
  {
    num: 2,
    before: 'She',
    prompt: '(watch)',
    after: 'TV every night.',
    answer: 'watches',
    accepted: ['watches'],
    ruleTip: 'Con she, verbo terminado en -ch agrega -es.',
  },
  {
    num: 3,
    before: 'We',
    prompt: '(not / go)',
    after: 'to school on Sundays.',
    answer: "don't go",
    accepted: ["don't go", 'do not go'],
    ruleTip: "Con we en negativo usamos don't + verbo base.",
  },
  {
    num: 4,
    before: 'Mia',
    prompt: '(always / wake up)',
    after: 'at 6:00 am.',
    answer: 'always wakes up',
    accepted: ['always wakes up'],
    ruleTip: 'Adverbio antes del verbo + -s por tercera persona (Mia = she).',
  },
  {
    num: 5,
    before: "Mia's brother",
    prompt: '(not / play)',
    after: 'sports.',
    answer: "doesn't play",
    accepted: ["doesn't play", 'does not play'],
    ruleTip: "Con he (Mia's brother) usamos doesn't + verbo base sin -s.",
  },
];

export interface WordOrderItem {
  letter: string;
  tokens: string[];
  correctSentence: string;
  accepted: string[];
  grammarHint: string;
}

export const WORD_ORDER_ITEMS: WordOrderItem[] = [
  {
    letter: 'a',
    tokens: ['wake up', 'usually', 'do', 'What time', 'you', '?'],
    correctSentence: 'What time do you usually wake up?',
    accepted: ['What time do you usually wake up?'],
    grammarHint: 'Pregunta: What time + do + sujeto + adverbio + verbo?',
  },
  {
    letter: 'b',
    tokens: ['breakfast', 'at home', "doesn't", 'Leo', 'have'],
    correctSentence: "Leo doesn't have breakfast at home.",
    accepted: ["Leo doesn't have breakfast at home.", "Leo doesn't have breakfast at home"],
    grammarHint: "Negativo 3.ª persona: Leo + doesn't + have.",
  },
  {
    letter: 'c',
    tokens: ['on Sundays', 'often', 'play', 'Mia', 'football'],
    correctSentence: 'Mia often plays football on Sundays.',
    accepted: ['Mia often plays football on Sundays.', 'Mia often plays football on Sundays'],
    grammarHint: 'Recuerda agregar -s a play porque Mia es 3.ª persona (she).',
  },
  {
    letter: 'd',
    tokens: ['TV', 'watch', 'every night', 'he'],
    correctSentence: 'He watches TV every night.',
    accepted: ['He watches TV every night.', 'He watches TV every night'],
    grammarHint: 'Mayúscula inicial (He) + watches (-es después de -ch).',
  },
  {
    letter: 'e',
    tokens: ['English class', 'never', 'Mia', 'miss'],
    correctSentence: 'Mia never misses English class.',
    accepted: ['Mia never misses English class.', 'Mia never misses English class'],
    grammarHint: 'miss termina en -ss → misses en 3.ª persona.',
  },
];

export interface TrueFalseItem {
  num: number;
  statement: string;
  correct: 'TRUE' | 'FALSE' | 'CLASS';
  explanation: string;
}

export const TRUE_FALSE_ITEMS: TrueFalseItem[] = [
  {
    num: 1,
    statement: 'Mia always wakes up at 6:00 am.',
    correct: 'TRUE',
    explanation: 'En el diálogo Mia dice: "I always wake up at 6:00 am."',
  },
  {
    num: 2,
    statement: 'Leo always has breakfast at home.',
    correct: 'FALSE',
    explanation: 'Leo dice: "I sometimes wake up at 7:30, so I don\'t have breakfast at home."',
  },
  {
    num: 3,
    statement: "Mia's brother plays football on Sundays.",
    correct: 'FALSE',
    explanation: 'Mia dice: "My brother doesn\'t play sports; he watches TV every night."',
  },
  {
    num: 4,
    statement: 'Mia never misses English class.',
    correct: 'TRUE',
    explanation: 'Mia afirma: "I never miss English class. I practice every day."',
  },
  {
    num: 5,
    statement: 'Rosa eats breakfast at 6 am. (Pregunta sobre la clase / docente)',
    correct: 'CLASS',
    explanation: 'Verificación en vivo con la docente Rosa o compañera del aula.',
  },
];

export interface SpotErrorItem {
  id: string;
  wrong: string;
  right: string;
  why: string;
}

export const SPOT_ERRORS: SpotErrorItem[] = [
  {
    id: 'err-1',
    wrong: 'He watch TV.',
    right: 'He watches TV.',
    why: 'Con he/she/it, los verbos terminados en -ch agregan -es.',
  },
  {
    id: 'err-2',
    wrong: 'She play football.',
    right: 'She plays football.',
    why: 'En afirmativo de 3.ª persona (she), se agrega -s al verbo.',
  },
  {
    id: 'err-3',
    wrong: "He don't have breakfast.",
    right: "He doesn't have breakfast.",
    why: "Para negar con he/she/it usamos doesn't (no don't) + verbo base.",
  },
];

export const SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    shortTitle: 'Portada',
    teacherNotes: [
      'Presentar el título de la Unidad 3 y la Sesión N° 21.',
      'Saludar en inglés y contextualizar con el escudo de la I.E. Simón Bolívar – Cusco.',
    ],
  },
  {
    id: 2,
    shortTitle: 'Cuadro curricular',
    teacherNotes: [
      'Leer brevemente el propósito y la evidencia esperada (5–6 oraciones sobre su rutina).',
      'Acordar las normas de convivencia antes de iniciar.',
    ],
  },
  {
    id: 3,
    shortTitle: 'Inicio y saberes previos',
    teacherNotes: [
      'Activar conocimientos previos contrastando el verbo TO BE con verbos de acción.',
      'Hacer preguntas rápidas orales: "How often do you wake up at 6 am?"',
    ],
  },
  {
    id: 4,
    shortTitle: 'I. Let’s Observe',
    sectionTab: { roman: 'I', label: "LET'S OBSERVE:" },
    teacherNotes: [
      'A: wake up | B: get up | C: have breakfast | D: have lunch | E: have dinner | F: play football | G: watch TV | H: study English.',
      'Invitar a estudiantes a pasar a la pizarra o responder oralmente antes de revelar.',
    ],
  },
  {
    id: 5,
    shortTitle: 'Grammar 1: Adverbios',
    teacherNotes: [
      'Explicar la escala de frecuencia de 100% (Always) a 0% (Never).',
      'Destacar la posición del adverbio: antes del verbo principal.',
    ],
  },
  {
    id: 6,
    shortTitle: 'Grammar 2: + / -',
    teacherNotes: [
      'Enfatizar las terminaciones -s / -es / -ies para he, she, it en afirmativo.',
      "Recordar que después de don't / doesn't el verbo vuelve a su forma base.",
    ],
  },
  {
    id: 7,
    shortTitle: 'Grammar 3: Preguntas',
    teacherNotes: [
      'Practicar en coro Do you...? / Does she...? y sus respuestas cortas.',
      'Modelar Wh-questions: What time do you usually...? y How often do you...?',
    ],
  },
  {
    id: 8,
    shortTitle: 'II. Video Listening',
    sectionTab: { roman: 'II', label: "LET'S LISTEN:" },
    teacherNotes: [
      'Proyectar primero la sección del diálogo (03:20) sin leer respuestas.',
      'Respuesta guía: Mia\'s brother watches TV every night (he doesn\'t play sports).',
    ],
  },
  {
    id: 9,
    shortTitle: 'II. Complete Dialogue',
    sectionTab: { roman: 'II', label: "LET'S LISTEN:" },
    teacherNotes: [
      'Respuestas: 1) wake up | 2) 6:00 am | 3) have breakfast | 4) 7:30 | 5) have breakfast | 6) play sports | 7) play football | 8) watches TV | 9) study English | 10) English class.',
    ],
  },
  {
    id: 10,
    shortTitle: 'III. Let’s Understand',
    sectionTab: { roman: 'III', label: "LET'S UNDERSTAND:" },
    teacherNotes: [
      "a) She always wakes up at 6:00 am. | b) No, he doesn't. | c) She often plays football on Sundays. | d) He watches TV every night. | e) She never misses English class.",
    ],
  },
  {
    id: 11,
    shortTitle: 'IV. Practice 1',
    sectionTab: { roman: 'IV', label: "LET'S PRACTICE:" },
    teacherNotes: [
      'Escala 100%→0%: Always, Usually, Often, Sometimes, Never.',
      "Verbos: 1) play | 2) watches | 3) don't go | 4) always wakes up | 5) doesn't play.",
    ],
  },
  {
    id: 12,
    shortTitle: 'IV. Practice 2 (Order)',
    sectionTab: { roman: 'IV', label: "LET'S PRACTICE:" },
    teacherNotes: [
      "a) What time do you usually wake up? | b) Leo doesn't have breakfast at home. | c) Mia often plays football on Sundays. | d) He watches TV every night. | e) Mia never misses English class.",
    ],
  },
  {
    id: 13,
    shortTitle: 'Pair Interview & Tally',
    teacherNotes: [
      'Trabajo en pares (5 min) usando las 4 preguntas guía.',
      'Anotar en vivo los votos de la clase en la tabla Class Routine Tally.',
    ],
  },
  {
    id: 14,
    shortTitle: 'Juego: True or False?',
    teacherNotes: [
      '1) TRUE | 2) FALSE | 3) FALSE | 4) TRUE | 5) Según verificación real con la profesora Rosa en clase.',
    ],
  },
  {
    id: 15,
    shortTitle: 'Feedback & Useful Words',
    teacherNotes: [
      "Correcciones: He watches TV / She plays football / He doesn't have breakfast.",
      'Cerrar con el reto oral rápido: Two truths and one lie.',
    ],
  },
  {
    id: 16,
    shortTitle: 'V. Let’s Create',
    sectionTab: { roman: 'V', label: "LET'S CREATE:" },
    teacherNotes: [
      'Producto: párrafo de 5–6 oraciones sobre su rutina diaria (afirmativo, negativo y adverbios de frecuencia).',
      'Aplicar autoevaluación con las 3 caritas y preguntas de metacognición.',
    ],
  },
  {
    id: 17,
    shortTitle: 'Answer Key Docente',
    teacherNotes: [
      'Solucionario maestro para proyectar en la revisión final o consultar como docente.',
    ],
  },
];
