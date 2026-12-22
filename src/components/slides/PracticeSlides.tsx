import React, { useState } from 'react';
import { Check, Eye, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  PRACTICE_VERBS,
  SPOT_ERRORS,
  TRUE_FALSE_ITEMS,
  WORD_ORDER_ITEMS,
} from '../../data/slidesData';
import { SectionHeaderBar } from '../WorkbookVisuals';
import {
  checkFrequencyOrder,
  computeTallyPercentage,
  isBlankMatch,
  isSentenceMatch,
} from '../../utils/exerciseLogic';

export function Slide11Practice1({ globalReveal }: { globalReveal: boolean }) {
  const bankWords = ['Sometimes', 'Often', 'Never', 'Usually', 'Always'];
  const percentages = [100, 80, 60, 30, 0];
  const [selectedAdv, setSelectedAdv] = useState<string | null>(null);
  const [slots, setSlots] = useState<Array<string | null>>([null, null, null, null, null]);
  const [verbInputs, setVerbInputs] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const slotChecks = checkFrequencyOrder(slots);
  const expectedOrder = ['Always', 'Usually', 'Often', 'Sometimes', 'Never'];

  const handleSlotClick = (idx: number) => {
    if (selectedAdv) {
      setSlots((prev) => {
        const next = [...prev];
        next[idx] = selectedAdv;
        return next;
      });
      setSelectedAdv(null);
      setChecked(false);
    } else if (slots[idx]) {
      setSlots((prev) => {
        const next = [...prev];
        next[idx] = null;
        return next;
      });
      setChecked(false);
    }
  };

  const handleRevealAll = () => {
    setSlots([...expectedOrder]);
    const filled: Record<number, string> = {};
    PRACTICE_VERBS.forEach((v) => {
      filled[v.num] = v.answer;
    });
    setVerbInputs(filled);
    setChecked(true);
  };

  const handleReset = () => {
    setSlots([null, null, null, null, null]);
    setVerbInputs({});
    setChecked(false);
    setSelectedAdv(null);
  };

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        roman="IV"
        label="LET'S PRACTICE 1:"
        rightBadge="Frequency Adverbs + Verbs"
      />

      <div className="flex-1 p-4 md:p-5 flex flex-col justify-between gap-3 overflow-y-auto">
        {/* Top Part: Gradient Scale Ordering */}
        <div className="bg-white workbook-card-sm rounded-xl p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display font-bold text-slate-900 text-sm">
                1. Ubica en la escala (100% → 0%):
              </span>
              {bankWords.map((word) => {
                const used = slots.includes(word);
                const active = selectedAdv === word;
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => setSelectedAdv(active ? null : word)}
                    className={`px-2.5 py-1 rounded-lg border-2 border-slate-900 font-bold text-xs cursor-pointer ${
                      active
                        ? 'bg-orange-500 text-white'
                        : used
                          ? 'bg-slate-200 text-slate-500 line-through'
                          : 'bg-amber-50 hover:bg-yellow-100 text-slate-900'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setChecked(true)}
                className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-lg border-2 border-slate-900 flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" /> Comprobar
              </button>
              <button
                type="button"
                onClick={handleRevealAll}
                className="px-3 py-1 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs rounded-lg border-2 border-slate-900 flex items-center gap-1 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" /> Revelar
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reiniciar práctica 1"
                className="p-1.5 bg-white hover:bg-slate-100 rounded-lg border-2 border-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="h-4 w-full rounded-full frequency-gradient border-2 border-slate-900" />

          <div className="grid grid-cols-5 gap-2">
            {percentages.map((pct, idx) => {
              const value = globalReveal ? expectedOrder[idx] : slots[idx];
              const isOk = checked ? (globalReveal ? true : slotChecks[idx]) : null;
              return (
                <button
                  key={pct}
                  type="button"
                  onClick={() => handleSlotClick(idx)}
                  className={`p-2 rounded-lg border-2 text-center cursor-pointer transition-colors ${
                    isOk === true
                      ? 'bg-emerald-100 border-emerald-700'
                      : isOk === false
                        ? 'bg-rose-100 border-rose-700'
                        : 'bg-slate-50 border-slate-900 hover:bg-amber-50'
                  }`}
                >
                  <div className="font-mono font-bold text-xs text-slate-600 tabular-nums">{pct}%</div>
                  <div className="font-display font-bold text-sm md:text-base text-slate-900 mt-0.5">
                    {value || '______'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Part: Verb Conjugation */}
        <div className="bg-white workbook-card-sm rounded-xl p-4 md:p-5 space-y-3 flex-1 flex flex-col justify-center">
          <p className="font-display font-bold text-slate-900 text-base md:text-lg">
            2. Completa con la forma correcta del verbo en Present Simple:
          </p>
          <div className="space-y-3">
            {PRACTICE_VERBS.map((item) => {
              const val = globalReveal ? item.answer : verbInputs[item.num] || '';
              const isOk = checked && val ? isBlankMatch(val, item.accepted) : null;
              return (
                <div key={item.num} className="flex flex-wrap items-center gap-2 text-base md:text-lg font-medium text-slate-900">
                  <span className="font-display font-bold text-orange-600 w-6">{item.num}.</span>
                  <span>{item.before}</span>
                  <span className="text-xs md:text-sm font-bold text-slate-500">{item.prompt}</span>
                  <input
                    type="text"
                    aria-label={`Verbo ${item.num}`}
                    value={val}
                    onChange={(e) => {
                      setVerbInputs((prev) => ({ ...prev, [item.num]: e.target.value }));
                      setChecked(false);
                    }}
                    placeholder="________"
                    className={`w-40 px-2.5 py-0.5 text-center font-bold border-b-2 border-dotted rounded-t focus:outline-none ${
                      isOk === true
                        ? 'bg-emerald-100 border-emerald-700 text-emerald-900'
                        : isOk === false
                          ? 'bg-rose-100 border-rose-700 text-rose-900'
                          : 'bg-amber-50 border-slate-900'
                    }`}
                  />
                  <span>{item.after}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide12Practice2({ globalReveal }: { globalReveal: boolean }) {
  const [sentences, setSentences] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const handleRevealAll = () => {
    const filled: Record<string, string> = {};
    WORD_ORDER_ITEMS.forEach((item) => {
      filled[item.letter] = item.correctSentence;
    });
    setSentences(filled);
    setChecked(true);
  };

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        roman="IV"
        label="LET'S PRACTICE 2: ORDER THE WORDS"
        rightBadge="Capital Letters & 3rd Person (-s / -es)"
      />

      <div className="flex-1 p-4 md:p-5 flex flex-col justify-between gap-2.5 overflow-y-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display font-bold text-slate-900 text-sm md:text-base">
            Ordena las palabras y corrige mayúsculas y verbos en tercera persona:
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-lg border-2 border-slate-900 flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" /> Comprobar
            </button>
            <button
              type="button"
              onClick={handleRevealAll}
              className="px-3 py-1 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs rounded-lg border-2 border-slate-900 flex items-center gap-1 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> Revelar
            </button>
            <button
              type="button"
              onClick={() => {
                setSentences({});
                setChecked(false);
              }}
              aria-label="Reiniciar ordenamiento"
              className="p-1.5 bg-white hover:bg-slate-100 rounded-lg border-2 border-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="space-y-2.5 flex-1 flex flex-col justify-center">
          {WORD_ORDER_ITEMS.map((item) => {
            const val = globalReveal ? item.correctSentence : sentences[item.letter] || '';
            const isOk = checked && val ? isSentenceMatch(val, item.accepted) : null;
            return (
              <div
                key={item.letter}
                className="bg-white workbook-card-sm rounded-xl px-4 py-2.5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center gap-2 text-sm md:text-base">
                  <span className="font-display font-bold text-orange-600">{item.letter}.</span>
                  <span className="font-mono font-bold text-slate-700 bg-amber-50 border border-slate-300 rounded px-2 py-0.5 text-xs md:text-sm">
                    {item.tokens.join(' / ')}
                  </span>
                </div>
                <input
                  type="text"
                  aria-label={`Oración ordenada ${item.letter}`}
                  value={val}
                  onChange={(e) => {
                    setSentences((prev) => ({ ...prev, [item.letter]: e.target.value }));
                    setChecked(false);
                  }}
                  placeholder="Escribe la oración ordenada y corregida..."
                  className={`w-full border-b-2 border-dotted px-2 py-1 font-bold text-sm md:text-base focus:outline-none ${
                    isOk === true
                      ? 'bg-emerald-50 border-emerald-700 text-emerald-900'
                      : isOk === false
                        ? 'bg-rose-50 border-rose-700 text-rose-900'
                        : 'border-slate-500 text-slate-900 focus:border-orange-500'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Slide13PairInterview() {
  const questions = [
    'What time do you wake up?',
    'Do you play sports?',
    'How often do you study English?',
    'Do you have breakfast at home?',
  ];

  const [tallies, setTallies] = useState([
    { id: 'wake6', label: 'Despiertan a las 6:00 am', count: 12 },
    { id: 'breakfast', label: 'Desayunan en casa', count: 18 },
    { id: 'sports', label: 'Hacen deporte (play sports)', count: 15 },
    { id: 'english', label: 'Practican inglés seguido', count: 10 },
  ]);

  const totalStudents = Math.max(
    1,
    tallies.reduce((max, t) => Math.max(max, t.count), 25)
  );

  const updateCount = (id: string, delta: number) => {
    setTallies((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, count: Math.max(0, row.count + delta) } : row
      )
    );
  };

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="PAIR INTERVIEW & CLASS ROUTINE TALLY"
        rightBadge="Speaking & Live Classroom Poll"
      />

      <div className="flex-1 p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch overflow-y-auto">
        {/* Left: 4 Interview Questions */}
        <div className="lg:col-span-6 bg-sky-50 workbook-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-2xl text-slate-900">
              Entrevista en pares (5 min)
            </h3>
            <p className="text-sm font-semibold text-slate-700 mt-1">
              Pregunta a tu compañero(a) y anota sus respuestas:
            </p>

            <div className="mt-4 space-y-3">
              {questions.map((q, i) => (
                <div
                  key={q}
                  className="bg-white border-2 border-slate-900 rounded-xl px-4 py-3 font-display font-bold text-lg md:text-xl text-slate-900 shadow-[2px_2px_0_#0F172A]"
                >
                  <span className="text-orange-600 mr-2">{i + 1}.</span>
                  {q}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 text-xs md:text-sm font-bold text-sky-900">
            Responde con adverbios: always, usually, often, sometimes, never.
          </p>
        </div>

        {/* Right: Live Class Routine Tally */}
        <div className="lg:col-span-6 bg-white workbook-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2.5">
              <h3 className="font-display font-bold text-2xl text-slate-900">
                Class Routine Tally
              </h3>
              <span className="text-xs font-bold text-orange-700">
                Conteo en vivo en pizarra
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {tallies.map((row) => {
                const pct = computeTallyPercentage(row.count, totalStudents);
                return (
                  <div
                    key={row.id}
                    className="bg-amber-50/70 border-2 border-slate-900 rounded-xl p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 text-sm md:text-base">
                        {row.label}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateCount(row.id, -1)}
                          aria-label={`Restar ${row.label}`}
                          className="w-7 h-7 bg-white hover:bg-rose-100 border-2 border-slate-900 rounded-md flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono font-bold text-lg w-9 text-center tabular-nums">
                          {row.count}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCount(row.id, 1)}
                          aria-label={`Sumar ${row.label}`}
                          className="w-7 h-7 bg-white hover:bg-emerald-100 border-2 border-slate-900 rounded-md flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="h-3 w-full bg-white border border-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-500 transition-all duration-200"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs font-semibold text-slate-500 text-right mt-2">
            Haz clic en + o – mientras levantan la mano en clase.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Slide14TrueFalse({ globalReveal }: { globalReveal: boolean }) {
  const [picks, setPicks] = useState<Record<number, 'TRUE' | 'FALSE'>>({});

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="JUEGO: TRUE OR FALSE?"
        rightBadge="Classroom Quiz"
      />

      <div className="flex-1 p-4 md:p-6 flex flex-col justify-between gap-3 overflow-y-auto">
        <div className="flex items-center justify-between">
          <p className="font-display font-bold text-slate-900 text-base md:text-lg">
            Elige TRUE (Verdadero) o FALSE (Falso) según el video y la clase:
          </p>
          <button
            type="button"
            onClick={() => setPicks({})}
            className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs rounded-lg border-2 border-slate-900 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
          </button>
        </div>

        <div className="space-y-3 flex-1 flex flex-col justify-center">
          {TRUE_FALSE_ITEMS.map((item) => {
            const pick = globalReveal
              ? item.correct === 'CLASS'
                ? 'TRUE'
                : item.correct
              : picks[item.num];
            const isEvaluated = Boolean(pick);
            const isRight =
              item.correct === 'CLASS' ? true : pick === item.correct;

            return (
              <div
                key={item.num}
                className="bg-white workbook-card-sm rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex-1">
                  <p className="font-display font-bold text-lg md:text-xl text-slate-900">
                    <span className="text-orange-600 mr-2">{item.num}.</span>
                    “{item.statement}”
                  </p>
                  {isEvaluated && (
                    <p
                      className={`mt-1 text-xs md:text-sm font-bold ${
                        isRight ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {item.correct === 'CLASS'
                        ? `Registrado: ${pick} · ${item.explanation}`
                        : isRight
                          ? `¡Correcto! ${item.explanation}`
                          : `Respuesta: ${item.correct}. ${item.explanation}`}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPicks((prev) => ({ ...prev, [item.num]: 'TRUE' }))}
                    className={`px-4 py-2 rounded-xl border-2 border-slate-900 font-display font-bold text-sm cursor-pointer transition-all ${
                      pick === 'TRUE'
                        ? 'bg-emerald-500 text-white shadow-[2px_2px_0_#0F172A]'
                        : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    TRUE
                  </button>
                  <button
                    type="button"
                    onClick={() => setPicks((prev) => ({ ...prev, [item.num]: 'FALSE' }))}
                    className={`px-4 py-2 rounded-xl border-2 border-slate-900 font-display font-bold text-sm cursor-pointer transition-all ${
                      pick === 'FALSE'
                        ? 'bg-rose-500 text-white shadow-[2px_2px_0_#0F172A]'
                        : 'bg-rose-50 text-rose-900 hover:bg-rose-100'
                    }`}
                  >
                    FALSE
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Slide15Feedback({ globalReveal }: { globalReveal: boolean }) {
  const [fixedMap, setFixedMap] = useState<Record<string, boolean>>({});
  const usefulWords = ['wake up', 'get up', 'have breakfast', 'have lunch', 'have dinner'];

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="FEEDBACK & USEFUL WORDS"
        rightBadge="Spot the Error!"
      />

      <div className="flex-1 p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch overflow-y-auto">
        {/* Left: Spot the error */}
        <div className="lg:col-span-7 bg-white workbook-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2.5">
              <h3 className="font-display font-bold text-2xl text-rose-700">
                Spot the error!
              </h3>
              <span className="text-xs font-bold text-slate-600">
                Haz clic para corregir en pizarra
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {SPOT_ERRORS.map((err) => {
                const isFixed = globalReveal || fixedMap[err.id];
                return (
                  <button
                    key={err.id}
                    type="button"
                    onClick={() =>
                      setFixedMap((prev) => ({ ...prev, [err.id]: !prev[err.id] }))
                    }
                    className={`w-full text-left p-3.5 rounded-xl border-2 border-slate-900 transition-all cursor-pointer ${
                      isFixed
                        ? 'bg-emerald-50 shadow-[3px_3px_0_#0F172A]'
                        : 'bg-rose-50 hover:bg-amber-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display font-bold text-lg md:text-xl ${
                          isFixed ? 'line-through text-slate-500' : 'text-rose-800'
                        }`}
                      >
                        ✗ {err.wrong}
                      </span>
                      <span className="text-xs font-bold bg-white border border-slate-900 rounded px-2 py-0.5">
                        {isFixed ? 'Corregido' : 'Corregir'}
                      </span>
                    </div>
                    {isFixed && (
                      <div className="mt-2 pt-2 border-t border-emerald-300">
                        <p className="font-display font-bold text-lg md:text-xl text-emerald-800">
                          ✓ {err.right}
                        </p>
                        <p className="text-xs md:text-sm font-semibold text-slate-700 mt-0.5">
                          {err.why}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Useful Words + Two Truths and One Lie */}
        <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
          <div className="bg-sky-50 workbook-card rounded-2xl p-5">
            <h3 className="font-display font-bold text-xl text-slate-900 border-b-2 border-slate-900 pb-2">
              Useful Words
            </h3>
            <ul className="mt-3 space-y-2">
              {usefulWords.map((w) => (
                <li
                  key={w}
                  className="bg-white border-2 border-slate-900 rounded-lg px-3.5 py-2 font-display font-bold text-base md:text-lg text-slate-900"
                >
                  • {w}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-yellow-100 workbook-card rounded-2xl p-5">
            <p className="text-xs font-bold text-orange-800 uppercase tracking-wider">
              Reto oral rápido
            </p>
            <h3 className="font-display font-bold text-xl text-slate-900 mt-1">
              Two truths and one lie
            </h3>
            <p className="text-sm font-semibold text-slate-800 mt-1.5 leading-snug">
              Di 2 rutinas verdaderas y 1 falsa usando adverbios de frecuencia. ¡La clase adivina cuál es la mentira!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
