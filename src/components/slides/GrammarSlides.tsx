import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FREQUENCY_ADVERBS } from '../../data/slidesData';
import { SectionHeaderBar } from '../WorkbookVisuals';

export function Slide5GrammarFrequency() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeAdverb = FREQUENCY_ADVERBS[activeIndex];

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="GRAMMAR ZONE 1 · ADVERBS OF FREQUENCY"
        rightBadge="100% → 0%"
      />

      <div className="flex-1 p-5 md:p-8 flex flex-col justify-between gap-5 overflow-y-auto">
        <div className="text-center">
          <h2 className="font-display font-bold text-slate-900 text-3xl md:text-4xl">
            HOW OFTEN DO YOU...?
          </h2>
          <p className="text-slate-600 font-semibold text-sm md:text-base mt-1">
            Haz clic en cada adverbio para ver un ejemplo real de clase
          </p>
        </div>

        {/* Gradient Bar 100% -> 0% */}
        <div className="bg-white workbook-card rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-center font-mono font-bold text-sm md:text-base text-slate-900 px-1">
            <span className="text-emerald-700">100% (Todo el tiempo)</span>
            <span className="text-rose-700">0% (Nunca)</span>
          </div>

          <div className="h-7 w-full rounded-full frequency-gradient border-[2.5px] border-slate-900 shadow-inner" />

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
            {FREQUENCY_ADVERBS.map((adv, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={adv.word}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`p-3 rounded-xl border-[2.5px] border-slate-900 text-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-100 shadow-[4px_4px_0_#0F172A] -translate-y-1'
                      : 'bg-slate-50 hover:bg-white'
                  }`}
                >
                  <div
                    className="font-mono font-bold text-xl md:text-2xl tabular-nums"
                    style={{ color: adv.color }}
                  >
                    {adv.percent}%
                  </div>
                  <div className="font-display font-bold text-slate-900 text-lg md:text-xl mt-0.5">
                    {adv.word}
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-0.5">
                    {adv.spanish}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Formula & Example */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 bg-sky-50 workbook-card rounded-2xl p-4 flex flex-col justify-center">
            <p className="text-xs font-bold text-sky-800 uppercase tracking-wider mb-2">
              Fórmula visual (Posición del adverbio)
            </p>
            <div className="flex flex-wrap items-center gap-2 font-display font-bold text-base md:text-lg">
              <span className="bg-white border-2 border-slate-900 rounded-lg px-3 py-1.5">
                Sujeto
              </span>
              <span className="text-slate-800">+</span>
              <span className="bg-orange-400 text-white border-2 border-slate-900 rounded-lg px-3 py-1.5">
                Adverbio
              </span>
              <span className="text-slate-800">+</span>
              <span className="bg-sky-200 border-2 border-slate-900 rounded-lg px-3 py-1.5">
                Verbo
              </span>
              <span className="text-slate-800">+</span>
              <span className="bg-emerald-100 border-2 border-slate-900 rounded-lg px-3 py-1.5">
                Complemento
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-yellow-50 workbook-card rounded-2xl p-4 flex flex-col justify-center">
            <p className="text-xs font-bold text-amber-800 uppercase tracking-wider">
              Ejemplo seleccionado ({activeAdverb.word} · {activeAdverb.percent}%)
            </p>
            <p className="font-display font-bold text-slate-900 text-xl md:text-2xl mt-1.5">
              “{activeAdverb.example}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide6GrammarRules() {
  const [subjectMode, setSubjectMode] = useState<'plural' | 'third'>('third');

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="GRAMMAR ZONE 2 · PRESENT SIMPLE (+ / –)"
        rightBadge="Affirmative & Negative"
      />

      <div className="flex-1 p-5 md:p-6 flex flex-col justify-between gap-4 overflow-y-auto">
        {/* Interactive Subject Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-slate-900 rounded-xl px-4 py-2.5">
          <span className="font-display font-bold text-slate-900 text-sm md:text-base">
            Prueba cambiar el sujeto para ver cómo cambia el verbo:
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubjectMode('plural')}
              className={`px-3.5 py-1.5 rounded-lg border-2 border-slate-900 font-bold text-sm cursor-pointer transition-colors ${
                subjectMode === 'plural' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-800 hover:bg-sky-50'
              }`}
            >
              I / You / We / They
            </button>
            <button
              type="button"
              onClick={() => setSubjectMode('third')}
              className={`px-3.5 py-1.5 rounded-lg border-2 border-slate-900 font-bold text-sm cursor-pointer transition-colors ${
                subjectMode === 'third' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-800 hover:bg-orange-50'
              }`}
            >
              He / She / It (3.ª persona)
            </button>
          </div>
        </div>

        {/* Two Cards Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 items-stretch">
          {/* Card 1: Affirmative */}
          <div className="bg-emerald-50 workbook-card rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2.5">
                <h3 className="font-display font-bold text-2xl text-emerald-900">
                  + Affirmative
                </h3>
                <span className="font-mono font-bold text-sm bg-white border-2 border-slate-900 px-2.5 py-0.5 rounded-md">
                  {subjectMode === 'third' ? 'Verbo + -s / -es / -ies' : 'Verbo forma base'}
                </span>
              </div>

              <div className="mt-3 bg-white border-2 border-slate-900 rounded-xl p-3.5">
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Regla para He / She / It:
                </p>
                <div className="grid grid-cols-2 gap-2 mt-2 text-sm md:text-base font-bold text-slate-900">
                  <span>wake up → wake<span className="text-orange-600">s</span> up</span>
                  <span>play → play<span className="text-orange-600">s</span></span>
                  <span>watch → watch<span className="text-orange-600">es</span></span>
                  <span>miss → miss<span className="text-orange-600">es</span></span>
                  <span className="col-span-2">study → stud<span className="text-orange-600">ies</span> (consonante + y)</span>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <div className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2.5 font-semibold text-slate-900 text-base md:text-lg">
                  {subjectMode === 'plural' ? (
                    <>I always <strong className="text-emerald-700">eat</strong> breakfast at 7 am.</>
                  ) : (
                    <>Mia always <strong className="text-orange-600">wakes up</strong> at 6:00 am.</>
                  )}
                </div>
                <div className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2.5 font-semibold text-slate-900 text-base md:text-lg">
                  {subjectMode === 'plural' ? (
                    <>We often <strong className="text-emerald-700">study</strong> English every day.</>
                  ) : (
                    <>She often <strong className="text-orange-600">studies</strong> English every day.</>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Negative */}
          <div className="bg-rose-50 workbook-card rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2.5">
                <h3 className="font-display font-bold text-2xl text-rose-900">
                  – Negative
                </h3>
                <span className="font-mono font-bold text-sm bg-white border-2 border-slate-900 px-2.5 py-0.5 rounded-md">
                  {subjectMode === 'third' ? "doesn't + verbo base" : "don't + verbo base"}
                </span>
              </div>

              <div className="mt-3 bg-white border-2 border-slate-900 rounded-xl p-3.5">
                <p className="text-xs font-bold text-slate-500 uppercase">
                  ¡Ojo con el auxiliar!
                </p>
                <p className="mt-1.5 text-sm md:text-base font-bold text-slate-900">
                  I / You / We / They → <span className="text-rose-700">don't</span> + verbo base
                </p>
                <p className="mt-1 text-sm md:text-base font-bold text-slate-900">
                  He / She / It → <span className="text-rose-700">doesn't</span> + verbo base <span className="text-slate-600">(sin -s)</span>
                </p>
              </div>

              <div className="mt-3 space-y-2">
                <div className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2.5 font-semibold text-slate-900 text-base md:text-lg">
                  We <strong className="text-rose-700">don't go</strong> to school on Sundays.
                </div>
                <div className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2.5 font-semibold text-slate-900 text-base md:text-lg">
                  {subjectMode === 'plural' ? (
                    <>I <strong className="text-rose-700">don't have</strong> breakfast at home.</>
                  ) : (
                    <>Leo <strong className="text-rose-700">doesn't have</strong> breakfast at home.</>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 bg-yellow-100 border-2 border-slate-900 rounded-xl px-4 py-2 text-sm font-bold text-slate-900">
              “never” ya es negativo: Mia never misses English class.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide7GrammarQuestions() {
  const [selectedQ, setSelectedQ] = useState<number>(0);

  const pairs = [
    {
      question: 'Do you play sports?',
      answers: ['Yes, I do.', 'No, I don’t.'],
      note: 'Do + I / you / we / they + verbo base...?',
    },
    {
      question: 'Does Mia wake up at 6:00 am?',
      answers: ['Yes, she does.', 'No, she doesn’t.'],
      note: 'Does + he / she / it + verbo base (sin -s)...?',
    },
    {
      question: 'What time do you usually wake up?',
      answers: ['I usually wake up at 6:00 am.'],
      note: 'Wh-word + do/does + sujeto + adverbio + verbo?',
    },
    {
      question: 'How often do you study English?',
      answers: ['I study English every day.', 'I never miss English class.'],
      note: 'How often...? pregunta por frecuencia.',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="GRAMMAR ZONE 3 · QUESTIONS & SHORT ANSWERS"
        rightBadge="Do / Does · Wh-Questions"
      />

      <div className="flex-1 p-5 md:p-7 flex flex-col justify-between gap-5 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1">
          {/* Left: Question Patterns */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h3 className="font-display font-bold text-xl text-slate-900">
              Selecciona una pregunta para ver su respuesta:
            </h3>
            {pairs.map((item, idx) => {
              const isSelected = idx === selectedQ;
              return (
                <button
                  key={item.question}
                  type="button"
                  onClick={() => setSelectedQ(idx)}
                  className={`w-full text-left p-4 rounded-xl border-[2.5px] border-slate-900 flex items-center justify-between gap-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-100 shadow-[4px_4px_0_#0F172A] -translate-y-0.5'
                      : 'bg-white hover:bg-sky-50'
                  }`}
                >
                  <div>
                    <p className="font-display font-bold text-lg md:text-xl text-slate-900">
                      {item.question}
                    </p>
                    <p className="text-xs md:text-sm font-semibold text-slate-600 mt-0.5">
                      {item.note}
                    </p>
                  </div>
                  <ArrowRight className={`w-6 h-6 shrink-0 ${isSelected ? 'text-orange-600' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Right: Short Answers Arrow Target */}
          <div className="lg:col-span-5 bg-sky-50 workbook-card rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">
                Respuesta correspondiente
              </span>
              <h3 className="font-display font-bold text-2xl text-slate-900 mt-1">
                Short & Full Answers
              </h3>
              <div className="mt-4 space-y-3">
                {pairs[selectedQ].answers.map((ans) => (
                  <div
                    key={ans}
                    className="bg-white border-2 border-slate-900 rounded-xl px-4 py-3 font-display font-bold text-xl md:text-2xl text-emerald-700 shadow-[2px_2px_0_#0F172A]"
                  >
                    {ans}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border-2 border-slate-900 rounded-xl p-4 mt-4">
              <p className="font-bold text-slate-900 text-sm">
                Regla rápida de oro:
              </p>
              <p className="text-sm text-slate-700 mt-1">
                Si la pregunta empieza con <strong>Do / Does</strong>, responde con <strong>Yes / No</strong> + auxiliar. Si empieza con <strong>What time / How often</strong>, responde con la información.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
