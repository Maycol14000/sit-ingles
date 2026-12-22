import React, { useState } from 'react';
import { Check, Eye, RotateCcw, Sparkles } from 'lucide-react';
import { SESSION_INFO, VOCAB_ITEMS } from '../../data/slidesData';
import {
  SchoolCrestSVG,
  SectionHeaderBar,
  SelfCheckSmiley,
  VocabIllustrationSVG,
} from '../WorkbookVisuals';
import { isBlankMatch } from '../../utils/exerciseLogic';

export function Slide1Cover({ onStart }: { onStart: () => void }) {
  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      {/* Top Orange Gradient Bar */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 border-b-[3px] border-slate-900 px-6 py-3.5 flex items-center justify-between gap-4">
        <div className="bg-white border-2 border-slate-900 rounded-lg px-3.5 py-1 shadow-[2px_2px_0_#0F172A]">
          <span className="font-display font-bold text-slate-900 text-sm md:text-base tracking-wide">
            {SESSION_INFO.sessionNumber}
          </span>
        </div>

        <h2 className="font-display font-bold text-white title-outline text-xl md:text-3xl tracking-wider text-center">
          {SESSION_INFO.unitNumber}
        </h2>

        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-yellow-300 border-[3px] border-slate-900 shadow-[3px_3px_0_#0F172A] flex flex-col items-center justify-center shrink-0">
          <span className="font-display font-bold text-slate-900 text-base md:text-lg leading-none">
            3.°
          </span>
          <span className="font-display font-bold text-orange-700 text-sm md:text-base leading-tight">
            B–C
          </span>
        </div>
      </div>

      {/* Main Center Stage */}
      <div className="flex-1 px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <p className="text-sm md:text-base font-bold text-orange-700 tracking-wide">
            {SESSION_INFO.area} · {SESSION_INFO.cycle} · {SESSION_INFO.duration}
          </p>

          <h1 className="font-display font-bold text-sky-500 title-outline text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance">
            DESCRIBING: WHAT DO YOU DO?
          </h1>

          <div className="inline-block bg-amber-100 border-[2.5px] border-slate-900 rounded-xl px-5 py-2.5 shadow-[4px_4px_0_#0F172A]">
            <p className="font-display font-bold text-slate-900 text-xl md:text-2xl">
              Present Simple — My Daily Routine
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 pt-2 text-sm md:text-base font-semibold text-slate-700">
            <span>Fecha: {SESSION_INFO.dateRange}</span>
            <span aria-hidden="true">·</span>
            <span>{SESSION_INFO.approach}</span>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onStart}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-lg rounded-xl border-[2.5px] border-slate-900 shadow-[4px_4px_0_#0F172A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#0F172A] transition-all cursor-pointer"
            >
              Comenzar Sesión
            </button>
          </div>
        </div>

        {/* School Crest Card */}
        <div className="w-56 md:w-64 bg-white workbook-card rounded-2xl p-5 flex flex-col items-center text-center gap-3 shrink-0">
          <SchoolCrestSVG className="w-28 h-28 md:w-32 md:h-32" />
          <div>
            <p className="font-display font-bold text-slate-900 text-lg leading-snug">
              {SESSION_INFO.institution}
            </p>
            <p className="text-xs font-semibold text-slate-500 mt-1">
              Ciclo VII · Secundaria
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-sky-100 border-t-[2.5px] border-slate-900 px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm md:text-base font-bold text-slate-900">
        <span>Docente: {SESSION_INFO.teacher}</span>
        <span className="text-slate-600 font-semibold">
          Instrumento: {SESSION_INFO.instrument}
        </span>
      </div>
    </div>
  );
}

export function Slide2Curriculum() {
  const [selectedSelfCheck, setSelectedSelfCheck] = useState<'good' | 'process' | 'improve' | null>(null);

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="PROPÓSITO Y ACUERDOS DE CONVIVENCIA"
        rightBadge={`${SESSION_INFO.unitNumber} · ${SESSION_INFO.sessionNumber}`}
      />

      <div className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch lg:overflow-y-auto">
        {/* Curriculum Table */}
        <div className="lg:col-span-9 bg-white workbook-card rounded-xl overflow-hidden flex flex-col shrink-0">
          <div className="hidden sm:grid grid-cols-12 border-b-2 border-slate-900 bg-amber-100 font-display font-bold text-slate-900 text-sm md:text-base">
            <div className="col-span-4 px-4 py-2.5 border-r-2 border-slate-900">ELEMENTO</div>
            <div className="col-span-8 px-4 py-2.5">DESCRIPCIÓN DE LA SESIÓN</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 border-b-2 border-slate-900 flex-1">
            <div className="sm:col-span-4 px-4 py-2 sm:py-2.5 sm:border-r-2 border-b sm:border-b-0 border-slate-900 bg-sky-50 font-bold text-slate-900 text-sm md:text-base flex items-center">
              COMPETENCIAS
            </div>
            <div className="sm:col-span-8 px-4 py-2.5 text-sm md:text-base text-slate-800 flex flex-col justify-center gap-1">
              {SESSION_INFO.competencies.map((comp) => (
                <p key={comp} className="leading-snug">
                  • {comp}
                </p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 border-b-2 border-slate-900 flex-1">
            <div className="sm:col-span-4 px-4 py-2 sm:py-2.5 sm:border-r-2 border-b sm:border-b-0 border-slate-900 bg-amber-50 font-bold text-slate-900 text-sm md:text-base flex items-center">
              PROPÓSITO
            </div>
            <div className="sm:col-span-8 px-4 py-2.5 text-sm md:text-base text-slate-800 flex items-center leading-snug">
              {SESSION_INFO.purpose}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 border-b-2 border-slate-900 flex-1">
            <div className="sm:col-span-4 px-4 py-2 sm:py-2.5 sm:border-r-2 border-b sm:border-b-0 border-slate-900 bg-emerald-50 font-bold text-slate-900 text-sm md:text-base flex items-center">
              EVIDENCIA / PRODUCTO
            </div>
            <div className="sm:col-span-8 px-4 py-2.5 text-sm md:text-base text-slate-800 flex items-center leading-snug">
              {SESSION_INFO.evidence}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 flex-1">
            <div className="sm:col-span-4 px-4 py-2 sm:py-2.5 sm:border-r-2 border-b sm:border-b-0 border-slate-900 bg-orange-50 font-bold text-slate-900 text-sm md:text-base flex items-center">
              CRITERIOS DE EVALUACIÓN
            </div>
            <div className="sm:col-span-8 px-4 py-2.5 text-sm md:text-base text-slate-800 flex flex-col justify-center gap-0.5 leading-snug">
              <p>1. Diferencia los adverbios de frecuencia (100% a 0%).</p>
              <p>2. Usa el Present Simple en afirmativo (-s/-es), negativo (don’t/doesn’t) y pregunta.</p>
              <p>3. Redacta y expresa oralmente 5–6 oraciones sobre su rutina diaria.</p>
            </div>
          </div>
        </div>

        {/* Right Self-Evaluation Smileys */}
        <div className="lg:col-span-3 bg-yellow-50 workbook-card rounded-xl p-4 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-slate-900 text-lg text-center">
              Autoevaluación
            </h3>
            <p className="text-xs text-slate-600 text-center mt-0.5">
              Meta de aprendizaje
            </p>
          </div>

          <div className="space-y-3 my-3">
            {[
              { id: 'good' as const, label: 'Lo logré', bg: 'bg-emerald-100' },
              { id: 'process' as const, label: 'Estoy en proceso', bg: 'bg-amber-100' },
              { id: 'improve' as const, label: 'Necesito mejorar', bg: 'bg-rose-100' },
            ].map((item) => {
              const active = selectedSelfCheck === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSelfCheck(item.id)}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl border-2 border-slate-900 transition-all cursor-pointer text-left ${
                    active ? `${item.bg} shadow-[3px_3px_0_#0F172A]` : 'bg-white hover:bg-amber-50'
                  }`}
                >
                  <SelfCheckSmiley level={item.id} className="w-10 h-10 shrink-0" />
                  <span className="font-display font-bold text-slate-900 text-sm md:text-base">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-600 text-center font-medium">
            Instrumento: {SESSION_INFO.instrument}
          </p>
        </div>
      </div>

      {/* Bottom Classroom Agreements Banner */}
      <div className="bg-sky-100 border-t-[2.5px] border-slate-900 px-6 py-2.5 flex flex-wrap items-center justify-center md:justify-between gap-4 text-sm md:text-base font-bold text-slate-900">
        <span className="font-display text-orange-700">Normas de convivencia:</span>
        <span>1. Participar activamente</span>
        <span>2. Esperar turno para hablar</span>
        <span>3. Trabajar en el tiempo indicado</span>
      </div>
    </div>
  );
}

export function Slide3WarmUp() {
  const [focusColumn, setFocusColumn] = useState<'all' | 'tobe' | 'actions'>('all');

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        label="WARM UP · SABERES PREVIOS"
        rightBadge="Brainstorming"
      />

      <div className="flex-1 p-5 md:p-8 flex flex-col justify-between gap-5 overflow-y-auto">
        {/* Big Greeting Prompt */}
        <div className="bg-gradient-to-r from-amber-100 via-yellow-50 to-sky-100 workbook-card rounded-2xl p-5 text-center">
          <p className="text-sm font-bold text-orange-700 tracking-wide">
            INICIO DE CLASE
          </p>
          <h2 className="font-display font-bold text-slate-900 text-2xl sm:text-3xl md:text-4xl mt-1">
            “Good morning, class! How often do you...?”
          </h2>
          <p className="text-slate-700 text-sm md:text-base mt-2 font-medium">
            Recordemos la diferencia entre describir estados (<strong className="text-sky-700">TO BE</strong>) y hablar de rutinas (<strong className="text-orange-700">Action Verbs</strong>).
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setFocusColumn('all')}
            className={`px-4 py-1.5 rounded-lg border-2 border-slate-900 font-bold text-sm cursor-pointer transition-colors ${
              focusColumn === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-800 hover:bg-amber-50'
            }`}
          >
            Comparar ambos
          </button>
          <button
            type="button"
            onClick={() => setFocusColumn('tobe')}
            className={`px-4 py-1.5 rounded-lg border-2 border-slate-900 font-bold text-sm cursor-pointer transition-colors ${
              focusColumn === 'tobe' ? 'bg-sky-600 text-white' : 'bg-white text-slate-800 hover:bg-sky-50'
            }`}
          >
            Solo Verb TO BE
          </button>
          <button
            type="button"
            onClick={() => setFocusColumn('actions')}
            className={`px-4 py-1.5 rounded-lg border-2 border-slate-900 font-bold text-sm cursor-pointer transition-colors ${
              focusColumn === 'actions' ? 'bg-orange-500 text-white' : 'bg-white text-slate-800 hover:bg-orange-50'
            }`}
          >
            Solo Action Verbs
          </button>
        </div>

        {/* Two Columns Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div
            className={`bg-sky-50 workbook-card rounded-2xl p-5 flex flex-col justify-between transition-opacity ${
              focusColumn === 'actions' ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2.5">
                <h3 className="font-display font-bold text-2xl text-sky-800">
                  Verb TO BE
                </h3>
                <span className="font-mono font-bold text-sm bg-white border-2 border-slate-900 px-2.5 py-0.5 rounded-md">
                  am / is / are
                </span>
              </div>
              <p className="text-slate-700 font-semibold mt-3 text-base">
                Expresa identidad, emociones o estados:
              </p>
              <ul className="mt-3 space-y-2 text-base md:text-lg font-medium text-slate-900">
                <li className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2">
                  I <strong className="text-sky-700">am</strong> a student in 3° B.
                </li>
                <li className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2">
                  Mia <strong className="text-sky-700">is</strong> happy today.
                </li>
              </ul>
            </div>
            <p className="mt-4 text-sm font-bold text-sky-900 bg-sky-100 border border-sky-300 rounded-lg px-3 py-2">
              No necesita do / does para preguntar o negar.
            </p>
          </div>

          <div
            className={`bg-amber-50 workbook-card rounded-2xl p-5 flex flex-col justify-between transition-opacity ${
              focusColumn === 'tobe' ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2.5">
                <h3 className="font-display font-bold text-2xl text-orange-700">
                  Action Verbs
                </h3>
                <span className="font-mono font-bold text-sm bg-white border-2 border-slate-900 px-2.5 py-0.5 rounded-md">
                  wake up · play · watch · study
                </span>
              </div>
              <p className="text-slate-700 font-semibold mt-3 text-base">
                Expresan hábitos y rutinas diarias:
              </p>
              <ul className="mt-3 space-y-2 text-base md:text-lg font-medium text-slate-900">
                <li className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2">
                  I <strong className="text-orange-700">wake up</strong> at 6:00 am.
                </li>
                <li className="bg-white border-2 border-slate-900 rounded-xl px-4 py-2">
                  He <strong className="text-orange-700">watches</strong> TV every night.
                </li>
              </ul>
            </div>
            <p className="mt-4 text-sm font-bold text-orange-900 bg-orange-100 border border-orange-300 rounded-lg px-3 py-2">
              Sí usa do / does para preguntas y negativos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide4Observe({ globalReveal }: { globalReveal: boolean }) {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const wordBank = VOCAB_ITEMS.map((v) => v.phrase);
  const assignedWords = new Set(Object.values(assignments));

  const handleCardClick = (letter: string) => {
    if (selectedWord) {
      setAssignments((prev) => ({ ...prev, [letter]: selectedWord }));
      setSelectedWord(null);
      setChecked(false);
    } else if (assignments[letter]) {
      setAssignments((prev) => {
        const next = { ...prev };
        delete next[letter];
        return next;
      });
      setChecked(false);
    }
  };

  const handleRevealAll = () => {
    const full: Record<string, string> = {};
    VOCAB_ITEMS.forEach((v) => {
      full[v.letter] = v.phrase;
    });
    setAssignments(full);
    setChecked(true);
    setSelectedWord(null);
  };

  const handleReset = () => {
    setAssignments({});
    setChecked(false);
    setSelectedWord(null);
  };

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        roman="I"
        label="LET'S OBSERVE:"
        rightBadge="Daily Routine Vocabulary (A–H)"
      />

      <div className="flex-1 p-4 md:p-5 flex flex-col justify-between gap-3 overflow-y-auto">
        {/* Word Bank */}
        <div className="bg-amber-50 border-2 border-slate-900 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-slate-900 text-sm md:text-base mr-1">
              Word Bank:
            </span>
            {wordBank.map((word) => {
              const isUsed = assignedWords.has(word);
              const isSelected = selectedWord === word;
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => setSelectedWord(isSelected ? null : word)}
                  className={`px-3 py-1 rounded-lg border-2 border-slate-900 font-bold text-xs md:text-sm cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-orange-500 text-white shadow-[2px_2px_0_#0F172A] -translate-y-0.5'
                      : isUsed
                        ? 'bg-slate-200 text-slate-500 line-through'
                        : 'bg-white text-slate-900 hover:bg-yellow-100'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-4 h-4" /> Comprobar
            </button>
            <button
              type="button"
              onClick={handleRevealAll}
              className="px-3 py-1 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1 cursor-pointer"
            >
              <Eye className="w-4 h-4" /> Revelar
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reiniciar vocabulario"
              className="p-1.5 bg-white hover:bg-slate-100 text-slate-800 rounded-lg border-2 border-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2 rows of 4 cards (A–H) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
          {VOCAB_ITEMS.map((item) => {
            const currentVal = globalReveal ? item.phrase : assignments[item.letter] || '';
            const isCorrect = checked && currentVal ? isBlankMatch(currentVal, [item.phrase]) : null;

            return (
              <button
                key={item.letter}
                type="button"
                onClick={() => handleCardClick(item.letter)}
                className={`group flex flex-col justify-between p-2.5 rounded-xl border-[2.5px] border-slate-900 shadow-[3px_3px_0_#0F172A] transition-all text-left cursor-pointer ${item.bgTint} ${
                  selectedWord ? 'hover:-translate-y-0.5 hover:ring-2 hover:ring-orange-400' : ''
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="font-display font-bold text-slate-900 text-sm bg-white border-2 border-slate-900 w-7 h-7 rounded-md flex items-center justify-center">
                    {item.letter}
                  </span>
                  <span className="text-[11px] font-bold text-slate-600">
                    {item.timeHint}
                  </span>
                </div>

                <div className="w-full h-20 md:h-24 bg-white border-2 border-slate-900 rounded-lg p-1.5 flex items-center justify-center">
                  <VocabIllustrationSVG letter={item.letter} />
                </div>

                <div
                  className={`mt-2 w-full min-h-[34px] px-2 py-1 rounded-lg border-2 border-dashed flex items-center justify-center text-center font-display font-bold text-sm md:text-base ${
                    isCorrect === true
                      ? 'bg-emerald-100 border-emerald-700 text-emerald-900'
                      : isCorrect === false
                        ? 'bg-rose-100 border-rose-700 text-rose-900'
                        : currentVal
                          ? 'bg-white border-slate-900 text-slate-900'
                          : 'bg-white/80 border-slate-400 text-slate-400'
                  }`}
                >
                  {currentVal || (selectedWord ? 'Clic aquí' : '____________')}
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold text-slate-600 text-center flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-orange-500" />
          Haz clic en una palabra del banco arriba y luego en la tarjeta A–H correspondiente.
        </p>
      </div>
    </div>
  );
}
