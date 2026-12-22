import React, { useState } from 'react';
import {
  COMPREHENSION_QUESTIONS,
  DIALOGUE_LINES,
  PRACTICE_VERBS,
  SPOT_ERRORS,
  TRUE_FALSE_ITEMS,
  WORD_ORDER_ITEMS,
} from '../../data/slidesData';
import { SectionHeaderBar, SelfCheckSmiley } from '../WorkbookVisuals';

export function Slide16Create() {
  const [paragraph, setParagraph] = useState('');
  const [selfRatings, setSelfRatings] = useState<Record<number, 'good' | 'process' | 'improve'>>({});

  const metacognition = [
    '¿Qué aprendiste hoy sobre el presente simple?',
    '¿Pude elaborar oraciones en sus tres formas (+, –, ?)?',
    '¿Pude usar adverbios de frecuencia (always – never)?',
  ];

  const sentenceCount = paragraph
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean).length;

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        roman="V"
        label="LET'S CREATE:"
        rightBadge="Final Product & Metacognition"
      />

      <div className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch overflow-y-auto">
        {/* Left: Final Product Writing Task */}
        <div className="lg:col-span-7 bg-white workbook-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-2xl text-slate-900">
              Producto Final: My Daily Routine (5–6 oraciones)
            </h3>
            <p className="text-sm font-semibold text-slate-700 mt-1">
              Escribe un párrafo corto sobre tu rutina diaria usando <strong>Present Simple</strong> (afirmativo y negativo) y <strong>adverbios de frecuencia</strong>.
            </p>
            <div className="mt-2 bg-amber-50 border-2 border-slate-900 rounded-xl p-2.5 text-xs md:text-sm font-semibold text-slate-800">
              Ejemplo guía: <em>“I always wake up at 6:00 am and I have breakfast at home. I don’t play football on Mondays, but I often study English...”</em>
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
              <span>Borrador en clase (para sellar en cuaderno/ficha)</span>
              <span className="font-mono tabular-nums text-orange-700">
                Oraciones detectadas: {sentenceCount} / 5–6
              </span>
            </div>
            <textarea
              aria-label="Escribe tu párrafo de rutina diaria"
              value={paragraph}
              onChange={(e) => setParagraph(e.target.value)}
              placeholder="I always wake up at..."
              className="flex-1 min-h-[120px] w-full p-3 rounded-xl border-2 border-slate-900 bg-yellow-50/40 font-medium text-base text-slate-900 focus:outline-none focus:bg-white resize-none"
            />
          </div>

          <p className="text-xs font-bold text-sky-900 bg-sky-100 border border-sky-300 rounded-lg px-3 py-2">
            Reto en casa: comparte un audio o video corto leyendo tu rutina por WhatsApp.
          </p>
        </div>

        {/* Right: Self-evaluation & Metacognition */}
        <div className="lg:col-span-5 bg-yellow-50 workbook-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-xl text-slate-900">
              Autoevaluación y Metacognición
            </h3>
            <p className="text-xs font-semibold text-slate-600">
              Marca tu carita en cada criterio:
            </p>
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            {metacognition.map((question, qIdx) => (
              <div
                key={question}
                className="bg-white border-2 border-slate-900 rounded-xl p-3 space-y-2"
              >
                <p className="font-bold text-slate-900 text-sm leading-snug">
                  {qIdx + 1}. {question}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'good' as const, label: 'Lo logré' },
                    { id: 'process' as const, label: 'En proceso' },
                    { id: 'improve' as const, label: 'Mejorar' },
                  ].map((opt) => {
                    const active = selfRatings[qIdx] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSelfRatings((prev) => ({ ...prev, [qIdx]: opt.id }))
                        }
                        className={`p-1.5 rounded-lg border-2 border-slate-900 flex flex-col items-center gap-1 cursor-pointer transition-all ${
                          active ? 'bg-amber-100 shadow-[2px_2px_0_#0F172A]' : 'bg-slate-50 hover:bg-white'
                        }`}
                      >
                        <SelfCheckSmiley level={opt.id} className="w-7 h-7" />
                        <span className="text-[11px] font-bold text-slate-900">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide17AnswerKey() {
  const dialogueAnswers = DIALOGUE_LINES.flatMap((line) =>
    line.parts.filter(
      (p): p is Extract<(typeof line.parts)[number], { type: 'blank' }> => p.type === 'blank'
    )
  );

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="ANSWER KEY DOCENTE (SOLUCIONARIO)"
        rightBadge="Respaldo de revisión · Rosa Huamán Lavilla"
      />

      <div className="flex-1 p-4 md:p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 overflow-y-auto text-xs md:text-sm">
        {/* Slide 9 */}
        <div className="bg-white workbook-card-sm rounded-xl p-3.5">
          <h4 className="font-display font-bold text-orange-700 text-base border-b border-slate-300 pb-1">
            Diapositiva 9 · Dialogue
          </h4>
          <ol className="mt-2 space-y-0.5 font-semibold text-slate-800 list-decimal list-inside">
            {dialogueAnswers.map((b) => (
              <li key={b.blankId}>{b.displayAnswer}</li>
            ))}
          </ol>
        </div>

        {/* Slide 10 */}
        <div className="bg-white workbook-card-sm rounded-xl p-3.5">
          <h4 className="font-display font-bold text-sky-700 text-base border-b border-slate-300 pb-1">
            Diapositiva 10 · Understand
          </h4>
          <ul className="mt-2 space-y-1 font-semibold text-slate-800">
            {COMPREHENSION_QUESTIONS.map((q) => (
              <li key={q.letter}>
                <strong>{q.letter}.</strong> {q.answer}
              </li>
            ))}
          </ul>
        </div>

        {/* Slide 11 */}
        <div className="bg-white workbook-card-sm rounded-xl p-3.5">
          <h4 className="font-display font-bold text-emerald-700 text-base border-b border-slate-300 pb-1">
            Diapositiva 11 · Practice 1
          </h4>
          <p className="mt-2 font-bold text-slate-900">
            Escala: Always (100%) → Usually (80%) → Often (60%) → Sometimes (30%) → Never (0%)
          </p>
          <ul className="mt-1.5 space-y-0.5 font-semibold text-slate-800">
            {PRACTICE_VERBS.map((v) => (
              <li key={v.num}>
                <strong>{v.num}.</strong> {v.answer}
              </li>
            ))}
          </ul>
        </div>

        {/* Slide 12 */}
        <div className="bg-white workbook-card-sm rounded-xl p-3.5 md:col-span-2 lg:col-span-1">
          <h4 className="font-display font-bold text-amber-700 text-base border-b border-slate-300 pb-1">
            Diapositiva 12 · Order Words
          </h4>
          <ul className="mt-2 space-y-1 font-semibold text-slate-800">
            {WORD_ORDER_ITEMS.map((w) => (
              <li key={w.letter}>
                <strong>{w.letter}.</strong> {w.correctSentence}
              </li>
            ))}
          </ul>
        </div>

        {/* Slide 14 */}
        <div className="bg-white workbook-card-sm rounded-xl p-3.5">
          <h4 className="font-display font-bold text-rose-700 text-base border-b border-slate-300 pb-1">
            Diapositiva 14 · True or False?
          </h4>
          <ul className="mt-2 space-y-1 font-semibold text-slate-800">
            {TRUE_FALSE_ITEMS.map((t) => (
              <li key={t.num}>
                <strong>{t.num}.</strong> {t.correct === 'CLASS' ? 'Según aula / Rosa' : t.correct}
              </li>
            ))}
          </ul>
        </div>

        {/* Slide 15 */}
        <div className="bg-white workbook-card-sm rounded-xl p-3.5">
          <h4 className="font-display font-bold text-slate-900 text-base border-b border-slate-300 pb-1">
            Diapositiva 15 · Spot the Error
          </h4>
          <ul className="mt-2 space-y-1 font-semibold text-slate-800">
            {SPOT_ERRORS.map((e, i) => (
              <li key={e.id}>
                <strong>{i + 1}.</strong> {e.right}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
