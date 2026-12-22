import React, { useRef, useState } from 'react';
import { Check, Eye, Play, QrCode, RotateCcw } from 'lucide-react';
import { COMPREHENSION_QUESTIONS, DIALOGUE_LINES } from '../../data/slidesData';
import { CharacterAvatar, SectionHeaderBar } from '../WorkbookVisuals';
import { isBlankMatch } from '../../utils/exerciseLogic';

export function Slide8ListenVideo({ globalReveal }: { globalReveal: boolean }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showHintAnswer, setShowHintAnswer] = useState(false);

  const jumpToTime = (seconds: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = seconds;
    void vid.play().catch(() => {});
  };

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        roman="II"
        label="LET'S LISTEN:"
        rightBadge="Video animado: Leo y Mia"
      />

      <div className="flex-1 p-4 md:p-5 flex flex-col justify-between gap-3 overflow-y-auto">
        {/* Prompt Banner */}
        <div className="bg-amber-100 border-2 border-slate-900 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display font-bold text-slate-900 text-base md:text-lg">
            Consigna: “Watch and listen carefully! What does Mia’s brother do?”
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => jumpToTime(200)}
              className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> Ir al diálogo (03:20)
            </button>
            <button
              type="button"
              onClick={() => jumpToTime(0)}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 cursor-pointer"
            >
              Desde el inicio (00:00)
            </button>
          </div>
        </div>

        {/* Central 16:9 Video Frame + Optional QR Corner Card */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-9 bg-slate-950 workbook-card rounded-2xl overflow-hidden aspect-video w-full max-h-[410px] mx-auto flex items-center justify-center">
            <video
              ref={videoRef}
              src={`${import.meta.env.BASE_URL}assets/aistudio/video_e7c218e7.mp4`}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
            >
              Tu navegador no soporta la reproducción de video MP4.
            </video>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3 h-full justify-between">
            {/* Guiding Question Box */}
            <div className="bg-sky-50 workbook-card-sm rounded-xl p-3.5">
              <p className="text-xs font-bold text-sky-800 uppercase">Pregunta guía</p>
              <p className="font-display font-bold text-slate-900 text-base mt-1">
                What does Mia’s brother do?
              </p>
              <button
                type="button"
                onClick={() => setShowHintAnswer((v) => !v)}
                className="mt-2.5 w-full px-3 py-1.5 bg-white hover:bg-amber-50 text-slate-900 font-bold text-xs rounded-lg border-2 border-slate-900 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                {showHintAnswer || globalReveal ? 'Ocultar pista' : 'Ver respuesta'}
              </button>
              {(showHintAnswer || globalReveal) && (
                <p className="mt-2 text-sm font-bold text-emerald-800 bg-emerald-100 border border-emerald-400 rounded-lg p-2">
                  He doesn’t play sports; he watches TV every night.
                </p>
              )}
            </div>

            {/* Optional QR Box for sharing in classroom */}
            <div className="bg-white workbook-card-sm rounded-xl p-3 flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-100 border-2 border-slate-900 rounded-lg flex items-center justify-center shrink-0">
                <QrCode className="w-8 h-8 text-slate-900" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-900">video1_.mp4</p>
                <p className="text-slate-600">Diálogo de Leo y Mia listo para proyectar en aula.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide9Dialogue({ globalReveal }: { globalReveal: boolean }) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const allBlanks = DIALOGUE_LINES.flatMap((l) =>
    l.parts.filter((p): p is Extract<(typeof l.parts)[number], { type: 'blank' }> => p.type === 'blank')
  );

  const handleRevealAll = () => {
    const filled: Record<string, string> = {};
    allBlanks.forEach((b) => {
      filled[b.blankId] = b.displayAnswer;
    });
    setInputs(filled);
    setChecked(true);
  };

  const handleReset = () => {
    setInputs({});
    setChecked(false);
  };

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        roman="II"
        label="LET'S LISTEN: COMPLETE THE DIALOGUE"
        rightBadge="Notebook Activity"
      />

      <div className="flex-1 p-4 md:p-5 flex flex-col justify-between gap-3 overflow-y-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-50 border-2 border-slate-900 rounded-xl px-4 py-2">
          <p className="text-xs md:text-sm font-bold text-slate-800">
            Word hints: <span className="text-orange-700">wake up · 6:00 am · have breakfast · 7:30 · play sports · play football · watches TV · study English · English class</span>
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
              onClick={handleReset}
              aria-label="Reiniciar diálogo"
              className="p-1.5 bg-white hover:bg-slate-100 text-slate-800 rounded-lg border-2 border-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Notebook Dialogue Card */}
        <div className="bg-white workbook-card rounded-2xl p-4 md:p-5 notebook-lines space-y-2.5 flex-1 flex flex-col justify-center">
          {DIALOGUE_LINES.map((line) => (
            <div key={line.id} className="flex items-center gap-3">
              <CharacterAvatar character={line.speaker} className="w-10 h-10 shrink-0" />
              <div className="flex-1 text-sm md:text-base font-medium text-slate-900 leading-relaxed">
                <strong className={`font-display mr-1.5 ${line.speaker === 'Leo' ? 'text-sky-700' : 'text-rose-700'}`}>
                  {line.speaker}:
                </strong>
                {line.parts.map((part, idx) => {
                  if (part.type === 'text') {
                    return <span key={idx}>{part.value}</span>;
                  }
                  const value = globalReveal ? part.displayAnswer : inputs[part.blankId] || '';
                  const isRight = checked && value ? isBlankMatch(value, part.accepted) : null;
                  return (
                    <input
                      key={part.blankId}
                      type="text"
                      aria-label={`Espacio ${part.blankId}`}
                      value={value}
                      onChange={(e) => {
                        setInputs((prev) => ({ ...prev, [part.blankId]: e.target.value }));
                        setChecked(false);
                      }}
                      placeholder="________"
                      className={`inline-block mx-1 px-2 py-0.5 text-center font-bold border-b-2 border-dotted rounded-t focus:outline-none ${part.widthClass} ${
                        isRight === true
                          ? 'bg-emerald-100 border-emerald-700 text-emerald-900'
                          : isRight === false
                            ? 'bg-rose-100 border-rose-700 text-rose-900'
                            : 'bg-amber-50/70 border-slate-900 text-slate-900 focus:bg-yellow-100'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Slide10Understand({ globalReveal }: { globalReveal: boolean }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleReveal = (letter: string) => {
    setRevealed((prev) => ({ ...prev, [letter]: !prev[letter] }));
  };

  return (
    <div className="h-full flex flex-col justify-between workbook-paper">
      <SectionHeaderBar
        roman="III"
        label="LET'S UNDERSTAND:"
        rightBadge="Reading & Listening Comprehension"
      />

      <div className="flex-1 p-4 md:p-6 flex flex-col justify-between gap-3 overflow-y-auto">
        <div className="flex items-center justify-between">
          <p className="font-display font-bold text-slate-900 text-base md:text-lg">
            Responde las 5 preguntas sobre el diálogo de Leo y Mia:
          </p>
          <button
            type="button"
            onClick={() => {
              const all: Record<string, boolean> = {};
              COMPREHENSION_QUESTIONS.forEach((q) => {
                all[q.letter] = true;
              });
              setRevealed(all);
            }}
            className="px-3.5 py-1.5 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4" /> Revelar todas
          </button>
        </div>

        <div className="space-y-2.5 flex-1 flex flex-col justify-center">
          {COMPREHENSION_QUESTIONS.map((q) => {
            const isShown = globalReveal || revealed[q.letter];
            return (
              <div
                key={q.letter}
                className="bg-white workbook-card-sm rounded-xl px-4 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5"
              >
                <div className="flex-1">
                  <p className="font-display font-bold text-slate-900 text-base md:text-lg">
                    <span className="inline-block w-7 text-orange-600">{q.letter}.</span>
                    {q.question}
                  </p>
                  {isShown ? (
                    <p className="mt-1 ml-7 font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 rounded-lg px-3 py-1 text-sm md:text-base inline-block">
                      {q.answer}
                    </p>
                  ) : (
                    <input
                      type="text"
                      aria-label={`Respuesta ${q.letter}`}
                      value={answers[q.letter] || ''}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q.letter]: e.target.value }))}
                      placeholder="Escribe tu respuesta aquí..."
                      className="mt-1 ml-7 w-[90%] border-b-2 border-dotted border-slate-500 bg-transparent text-sm md:text-base font-medium text-slate-800 focus:outline-none focus:border-orange-500 py-0.5"
                    />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleReveal(q.letter)}
                  className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-slate-900 font-bold text-xs rounded-lg border-2 border-slate-900 shrink-0 cursor-pointer"
                >
                  {isShown ? 'Ocultar' : 'Revelar'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
