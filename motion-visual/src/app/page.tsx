"use client";

import {
  type Dispatch,
  type SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";

type Step = {
  id: number;
  title: string;
  headline: string;
  expression: string;
  explanation: string;
  highlightTokens: string[];
};

const STEPS: Step[] = [
  {
    id: 1,
    title: "Step 1",
    headline: "cosec और cot को sin/cos रूप में बदलें",
    expression: "(cosec A - cot A)(1 + cos A)",
    explanation:
      "cosec A = 1/sin A और cot A = cos A/sin A ⇒ (1/sin A - cos A/sin A) = (1 - cos A)/sin A",
    highlightTokens: ["cosec A", "cot A"],
  },
  {
    id: 2,
    title: "Step 2",
    headline: "नया numerator तैयार करें",
    expression: "((1 - cos A) / sin A)(1 + cos A)",
    explanation:
      "(1 - cos A)(1 + cos A) को एक साथ रखें ताकि सरलता से पहचान मिल सके",
    highlightTokens: ["(1 - cos A)", "(1 + cos A)"],
  },
  {
    id: 3,
    title: "Step 3",
    headline: "त्रिकोणमितीय पहचान लागू करें",
    expression: "((1 - cos A)(1 + cos A)) / sin A  →  sin²A / sin A",
    explanation:
      "पहचान: 1 - cos²A = sin²A ⇒ (1 - cos A)(1 + cos A) = sin²A, इसलिए पूरी अभिव्यक्ति sin²A / sin A = sin A",
    highlightTokens: ["(1 - cos A)(1 + cos A)", "sin²A"],
  },
  {
    id: 4,
    title: "Final",
    headline: "अंतिम उत्तर",
    expression: "sin A",
    explanation: "Expression = sin A ✓ Option (D) sin A",
    highlightTokens: ["sin A"],
  },
];

const STEP_DURATION = 5200;

const COLORS = [
  "from-sky-400/60 via-sky-500/20 to-transparent",
  "from-violet-400/60 via-fuchsia-500/20 to-transparent",
  "from-emerald-400/60 via-lime-500/20 to-transparent",
  "from-amber-400/60 via-orange-500/20 to-transparent",
];

const TOKEN_CLASS =
  "rounded-md bg-white/40 px-2 py-[2px] font-semibold text-slate-900 shadow-sm backdrop-blur";

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, STEP_DURATION);

    return () => clearInterval(interval);
  }, [isPaused]);

  const palette = useMemo(
    () => COLORS.map((color, idx) => ({ color, step: idx })),
    []
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
      <main className="relative flex w-full max-w-5xl flex-col gap-10 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-10 shadow-[0_0_60px_-20px_rgba(56,189,248,0.5)] backdrop-blur">
        <BackgroundAurora palette={palette} activeIndex={activeStep} />
        <header className="relative z-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300/80">
            Trigonometric Flow
          </span>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            (cosec A - cot A)(1 + cos A) का मोशन विज़ुअल समाधान
          </h1>
          <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
            हर चरण को धीरे-धीरे उभरते हुए देखें—कठिन त्रिकोणमितीय identity को
            भी स्मरणीय एनीमेशन में बदला गया है।
          </p>
        </header>
        <section className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <Timeline
            activeStep={activeStep}
            setIsPaused={setIsPaused}
            isPaused={isPaused}
          />
          <Stage activeStep={activeStep} />
        </section>
        <footer className="relative z-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/60 px-6 py-4 text-sm text-slate-300">
          <div>
            Tips: होवर करके किसी भी चरण पर रुके रहें या टैप करें—एनीमेशन आपकी
            learning गति के साथ sync होता है।
          </div>
          <button
            onClick={() => setActiveStep(0)}
            className="rounded-full border border-sky-400/70 bg-sky-400/20 px-4 py-2 font-semibold text-sky-100 transition hover:bg-sky-400/40"
          >
            Reset Journey
          </button>
        </footer>
      </main>
    </div>
  );
}

type TimelineProps = {
  activeStep: number;
  setIsPaused: Dispatch<SetStateAction<boolean>>;
  isPaused: boolean;
};

function Timeline({ activeStep, setIsPaused, isPaused }: TimelineProps) {
  return (
    <div className="flex flex-col gap-5">
      {STEPS.map((step, index) => {
        const isActive = activeStep === index;
        const hasPassed = index < activeStep;

        return (
          <div
            key={step.id}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onClick={() => setIsPaused((prev) => !prev)}
            className={`group relative flex cursor-pointer items-center gap-5 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition duration-500 hover:border-white/30 ${
              isActive ? "ring-2 ring-sky-400/60 ring-offset-4 ring-offset-slate-900" : ""
            }`}
          >
            <div className="relative flex h-12 w-12 items-center justify-center">
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br blur-lg transition-all duration-500 ${
                  isActive ? COLORS[index % COLORS.length] : "opacity-0"
                }`}
              />
              <div
                className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-slate-950/80 text-base font-semibold transition duration-500 ${
                  hasPassed ? "text-emerald-300" : "text-slate-100"
                }`}
              >
                {step.title}
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <span
                className={`text-xs font-semibold uppercase tracking-wide ${
                  isActive ? "text-sky-200" : "text-slate-400"
                }`}
              >
                {step.headline}
              </span>
              <div className="flex flex-col gap-2 transition duration-500">
                <ExpressionRow tokens={step.expression} />
                <p
                  className={`text-sm leading-relaxed text-slate-300 transition duration-500 ${
                    isActive ? "opacity-100" : "opacity-70"
                  }`}
                >
                  {step.explanation}
                </p>
              </div>
            </div>
            <MotionGlyph isActive={isActive} hasPassed={hasPassed} />
          </div>
        );
      })}
      <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
        <span className="inline-flex h-2 w-2 rounded-full bg-emerald-300/70" />
        {isPaused ? "Paused — क्लिक करके फिर से चलाएं" : "Auto-play चालू है"}
      </div>
    </div>
  );
}

type StageProps = {
  activeStep: number;
};

function Stage({ activeStep }: StageProps) {
  const step = STEPS[activeStep];
  const tokens = tokenizeExpression(step.expression, step.highlightTokens);

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 px-6 py-8 shadow-inner shadow-black/40">
      <div className="absolute -right-40 top-10 h-72 w-72 rounded-full bg-gradient-to-tr from-sky-500/20 via-cyan-500/10 to-transparent blur-3xl" />
      <div className="absolute -left-32 bottom-10 h-64 w-64 rounded-full bg-gradient-to-tr from-purple-500/20 via-fuchsia-500/10 to-transparent blur-3xl" />

      <div className="relative z-10 flex flex-col gap-6">
        <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
          Visual Stage
        </h2>
        <div className="flex flex-col gap-4">
          <div className="text-xs uppercase tracking-wide text-slate-400">
            Current Expression
          </div>
          <div className="flex flex-wrap items-center gap-3 text-2xl font-semibold text-white">
            {tokens.map((token, index) => (
              <span
                key={`${token.text}-${index}`}
                className={`whitespace-pre transition-all duration-500 ${
                  token.highlight
                    ? `${TOKEN_CLASS} scale-100 opacity-100`
                    : "text-slate-200/80"
                }`}
              >
                {token.text}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-relaxed text-slate-200">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Insight
          </span>
          {step.explanation}
        </div>
      </div>
      <ProgressRings activeIndex={activeStep} total={STEPS.length} />
    </div>
  );
}

type Token = {
  text: string;
  highlight: boolean;
};

function tokenizeExpression(expression: string, highlights: string[]): Token[] {
  if (highlights.length === 0) {
    return [{ text: expression, highlight: false }];
  }

  const escapeRegExp = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const patterns = highlights
    .filter(Boolean)
    .map((token) => new RegExp(escapeRegExp(token), "gi"));

  let segments: Token[] = [{ text: expression, highlight: false }];

  patterns.forEach((pattern) => {
    const nextSegments: Token[] = [];

    segments.forEach((segment) => {
      if (segment.highlight) {
        nextSegments.push(segment);
        return;
      }

      const text = segment.text;
      let lastIndex = 0;
      let match: RegExpExecArray | null;

      while ((match = pattern.exec(text)) !== null) {
        if (match.index > lastIndex) {
          nextSegments.push({
            text: text.slice(lastIndex, match.index),
            highlight: false,
          });
        }

        nextSegments.push({ text: match[0], highlight: true });
        lastIndex = match.index + match[0].length;
      }

      if (lastIndex < text.length) {
        nextSegments.push({
          text: text.slice(lastIndex),
          highlight: false,
        });
      }
    });

    segments = nextSegments;
  });

  return segments
    .map((segment) => ({
      text: segment.text,
      highlight: segment.highlight,
    }))
    .filter((segment) => segment.text.length > 0);
}

type ProgressProps = {
  activeIndex: number;
  total: number;
};

function ProgressRings({ activeIndex, total }: ProgressProps) {
  return (
    <div className="relative z-10 mt-8 flex items-center justify-center">
      <div className="relative h-48 w-48">
        <div className="absolute inset-0 flex items-center justify-center rounded-full border border-white/10 bg-white/5">
          <span className="text-center text-4xl font-bold text-white">
            {STEPS[activeIndex].title}
          </span>
        </div>
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 100 100"
        >
          {[...Array(total)].map((_, index) => {
            const radius = 42 + index * 3.5;
            const circumference = 2 * Math.PI * radius;
            const progress = activeIndex >= index ? circumference : 0;
            const dashArray = `${progress} ${circumference - progress}`;
            const strokeWidth = index === 0 ? 2.6 : 2;

            return (
              <circle
                key={`ring-${index}`}
                cx="50"
                cy="50"
                r={radius}
                stroke="url(#ring-gradient)"
                strokeWidth={strokeWidth}
                strokeDasharray={dashArray}
                strokeLinecap="round"
                fill="none"
                className="transition-all duration-700 ease-in-out"
              />
            );
          })}
          <defs>
            <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

type MotionGlyphProps = {
  isActive: boolean;
  hasPassed: boolean;
};

function MotionGlyph({ isActive, hasPassed }: MotionGlyphProps) {
  return (
    <div className="relative h-16 w-10 overflow-hidden">
      <div
        className={`absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent transition duration-700 ${
          isActive ? "w-full opacity-100" : "w-8 opacity-20"
        }`}
      />
      <div
        className={`absolute right-1/2 top-1/2 flex h-6 w-6 -translate-y-1/2 translate-x-1/2 -rotate-45 items-center justify-center rounded border border-white/20 transition duration-700 ${
          isActive
            ? "bg-sky-400/40 text-white"
            : hasPassed
            ? "bg-emerald-400/30 text-emerald-100"
            : "bg-white/5 text-slate-200/70"
        }`}
      >
        →
      </div>
    </div>
  );
}

type AuroraProps = {
  palette: { color: string; step: number }[];
  activeIndex: number;
};

function BackgroundAurora({ palette, activeIndex }: AuroraProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {palette.map((tone) => {
        const isVisible = activeIndex === tone.step;

        return (
          <div
            key={tone.step}
            className={`absolute -top-24 left-1/2 h-[480px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br ${tone.color} blur-3xl transition duration-[1600ms] ease-out ${
              isVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          />
        );
      })}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),transparent_60%)]" />
    </div>
  );
}

function ExpressionRow({ tokens }: { tokens: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-base text-slate-200">
      {tokens
        .split(" ")
        .filter((chunk) => chunk.length > 0)
        .map((chunk, index) => (
          <span
            key={`${chunk}-${index}`}
            className="whitespace-pre rounded-lg bg-white/5 px-2 py-1 font-mono tracking-tight text-slate-100/90 shadow-sm transition group-hover:bg-white/10"
          >
            {chunk}
          </span>
        ))}
    </div>
  );
}
