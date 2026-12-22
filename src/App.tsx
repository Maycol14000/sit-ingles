import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Grid,
  Maximize2,
  Minimize2,
  StickyNote,
  X,
} from 'lucide-react';
import { SLIDES_META } from './data/slidesData';
import { clampSlideIndex } from './utils/exerciseLogic';
import { SpiralRings } from './components/WorkbookVisuals';
import {
  Slide1Cover,
  Slide2Curriculum,
  Slide3WarmUp,
  Slide4Observe,
} from './components/slides/IntroSlides';
import {
  Slide5GrammarFrequency,
  Slide6GrammarRules,
  Slide7GrammarQuestions,
} from './components/slides/GrammarSlides';
import {
  Slide8ListenVideo,
  Slide9Dialogue,
  Slide10Understand,
} from './components/slides/ListenSlides';
import {
  Slide11Practice1,
  Slide12Practice2,
  Slide13PairInterview,
  Slide14TrueFalse,
  Slide15Feedback,
} from './components/slides/PracticeSlides';
import { Slide16Create, Slide17AnswerKey } from './components/slides/ClosingSlides';

function getInitialSlideIndex(): number {
  const params = new URLSearchParams(window.location.search);
  const slideParam = params.get('slide');
  if (slideParam) {
    const parsed = Number.parseInt(slideParam, 10);
    if (!Number.isNaN(parsed)) {
      return clampSlideIndex(parsed - 1, SLIDES_META.length);
    }
  }
  if (params.get('autostart') === '1') {
    return 1;
  }
  return 0;
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(getInitialSlideIndex);
  const [globalReveal, setGlobalReveal] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  const totalSlides = SLIDES_META.length;
  const currentMeta = SLIDES_META[currentIndex];

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = clampSlideIndex(nextIndex, totalSlides);
      setCurrentIndex(clamped);
      setGlobalReveal(false);
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        setShowOverview(false);
        setShowNotes(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageContainerRef.current) {
        await stageContainerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in embedded iframe sandboxes
    }
  };

  const renderSlide = () => {
    switch (currentIndex + 1) {
      case 1:
        return <Slide1Cover onStart={() => goToSlide(1)} />;
      case 2:
        return <Slide2Curriculum />;
      case 3:
        return <Slide3WarmUp />;
      case 4:
        return <Slide4Observe globalReveal={globalReveal} />;
      case 5:
        return <Slide5GrammarFrequency />;
      case 6:
        return <Slide6GrammarRules />;
      case 7:
        return <Slide7GrammarQuestions />;
      case 8:
        return <Slide8ListenVideo globalReveal={globalReveal} />;
      case 9:
        return <Slide9Dialogue globalReveal={globalReveal} />;
      case 10:
        return <Slide10Understand globalReveal={globalReveal} />;
      case 11:
        return <Slide11Practice1 globalReveal={globalReveal} />;
      case 12:
        return <Slide12Practice2 globalReveal={globalReveal} />;
      case 13:
        return <Slide13PairInterview />;
      case 14:
        return <Slide14TrueFalse globalReveal={globalReveal} />;
      case 15:
        return <Slide15Feedback globalReveal={globalReveal} />;
      case 16:
        return <Slide16Create />;
      case 17:
        return <Slide17AnswerKey />;
      default:
        return <Slide1Cover onStart={() => goToSlide(1)} />;
    }
  };

  return (
    <div
      ref={stageContainerRef}
      className="min-h-screen w-full bg-[#EFE6D5] flex flex-col justify-between"
    >
      {/* Top Presentation Toolbar */}
      <header className="w-full bg-white border-b-2 border-slate-900 px-4 md:px-6 py-2.5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <BookOpen className="w-5 h-5 text-orange-600 shrink-0" aria-hidden="true" />
          <span className="font-display font-bold text-slate-900 text-sm md:text-base truncate whitespace-nowrap">
            Sesión N° 21 · My Daily Routine
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-slate-900 font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Grid className="w-4 h-4" />
            <span className="font-mono tabular-nums">
              {currentIndex + 1} / {totalSlides}
            </span>
            <span className="hidden sm:inline">· Índice</span>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setGlobalReveal((v) => !v)}
            aria-pressed={globalReveal}
            className={`px-3 py-1.5 font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              globalReveal
                ? 'bg-emerald-500 text-white'
                : 'bg-white hover:bg-emerald-50 text-slate-900'
            }`}
          >
            {globalReveal ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span className="hidden sm:inline">
              {globalReveal ? 'Ocultar respuestas' : 'Revelar respuestas'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            aria-pressed={showNotes}
            className={`px-3 py-1.5 font-bold text-xs md:text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              showNotes
                ? 'bg-slate-900 text-white'
                : 'bg-white hover:bg-slate-100 text-slate-900'
            }`}
          >
            <StickyNote className="w-4 h-4" />
            <span className="hidden sm:inline">Notas</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            className="p-2 bg-white hover:bg-slate-100 text-slate-900 rounded-lg border-2 border-slate-900 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main 16:9 Slide Stage + Optional Presenter Notes */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center p-3 md:p-5 gap-4 overflow-y-auto lg:overflow-hidden">
        <div
          data-testid="slide-stage"
          data-slide-number={currentIndex + 1}
          className="w-full max-w-[1160px] lg:aspect-[16/9] min-h-[520px] lg:min-h-0 bg-white border-[3px] border-slate-900 rounded-2xl shadow-[6px_6px_0_#0F172A] overflow-hidden flex"
        >
          {currentIndex > 0 && <SpiralRings />}
          <div className="flex-1 lg:h-full overflow-y-auto lg:overflow-hidden">{renderSlide()}</div>
        </div>

        {/* Collapsible Presenter Notes Panel */}
        {showNotes && (
          <aside
            aria-label="Notas del presentador"
            className="w-full lg:w-80 bg-yellow-50 border-[2.5px] border-slate-900 rounded-2xl shadow-[4px_4px_0_#0F172A] p-4 flex flex-col gap-3 self-stretch max-h-[650px] overflow-y-auto shrink-0"
          >
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
              <h2 className="font-display font-bold text-slate-900 text-base">
                Notas · Diapositiva {currentIndex + 1}
              </h2>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                aria-label="Cerrar notas"
                className="p-1 hover:bg-amber-200 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-bold text-orange-700 text-sm">{currentMeta.shortTitle}</p>
            <ul className="space-y-2 text-sm text-slate-800 font-medium">
              {currentMeta.teacherNotes.map((note) => (
                <li key={note} className="bg-white border border-slate-300 rounded-lg p-2.5 leading-snug">
                  {note}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => goToSlide(16)}
              className="mt-auto px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg cursor-pointer"
            >
              Ir al Solucionario completo (Slide 17)
            </button>
          </aside>
        )}
      </main>

      {/* Bottom Slide Navigation Footer */}
      <footer className="w-full bg-white border-t-2 border-slate-900 px-4 md:px-6 py-2 flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-4 py-1.5 bg-white hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-900 font-bold text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Anterior
        </button>

        {/* Quick Slide Dots / Stepper */}
        <nav
          aria-label="Navegación de diapositivas"
          className="hidden md:flex items-center gap-1.5 overflow-x-auto py-1"
        >
          {SLIDES_META.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Ir a diapositiva ${slide.id}: ${slide.shortTitle}`}
                aria-current={active ? 'step' : undefined}
                title={`${slide.id}. ${slide.shortTitle}`}
                className={`h-7 min-w-[28px] px-2 rounded-md border-2 border-slate-900 font-mono font-bold text-xs transition-all cursor-pointer tabular-nums ${
                  active
                    ? 'bg-orange-500 text-white shadow-[2px_2px_0_#0F172A]'
                    : 'bg-slate-100 hover:bg-amber-100 text-slate-800'
                }`}
              >
                {slide.id}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentIndex === totalSlides - 1}
          className="px-4 py-1.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm rounded-lg border-2 border-slate-900 flex items-center gap-1.5 cursor-pointer"
        >
          Siguiente <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* Slide Overview Grid Modal */}
      {showOverview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Índice de diapositivas"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl max-h-[85vh] bg-[#FFFDF8] border-[3px] border-slate-900 rounded-2xl shadow-[6px_6px_0_#0F172A] flex flex-col overflow-hidden">
            <div className="bg-orange-500 border-b-2 border-slate-900 px-5 py-3 flex items-center justify-between">
              <h2 className="font-display font-bold text-white title-outline-sm text-xl">
                Índice de Diapositivas (1 – 17)
              </h2>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                aria-label="Cerrar índice"
                className="p-1.5 bg-white hover:bg-amber-100 border-2 border-slate-900 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-y-auto">
              {SLIDES_META.map((slide, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      goToSlide(idx);
                      setShowOverview(false);
                    }}
                    className={`p-3 rounded-xl border-2 border-slate-900 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-100 shadow-[3px_3px_0_#0F172A]'
                        : 'bg-white hover:bg-sky-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs bg-slate-900 text-white px-2 py-0.5 rounded">
                        #{slide.id}
                      </span>
                      {slide.sectionTab && (
                        <span className="font-display font-bold text-xs text-orange-700">
                          {slide.sectionTab.roman}
                        </span>
                      )}
                    </div>
                    <p className="font-display font-bold text-slate-900 text-sm mt-2 leading-snug">
                      {slide.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
