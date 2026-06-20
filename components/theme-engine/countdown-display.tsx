"use client";

import { useState, useEffect } from "react";
import { COUNTDOWN_LAYOUTS } from "@/lib/constants/theme-constants";

export function CountdownDisplay({ targetDate, layout = "horizontal", labels, expiredText }: { targetDate: string, layout?: string, labels?: any, expiredText?: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const target = new Date(targetDate).getTime();
    if (isNaN(target)) return;

    // Compute immediately on mount to avoid flicker
    const now = new Date().getTime();
    const distance = target - now;
    if (distance < 0) {
      setIsExpired(true);
      return;
    }
    setTimeLeft({
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000)
    });

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        clearInterval(interval);
        setIsExpired(true);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  // SSR-safe: render empty placeholder until client-mounted
  if (!isMounted) {
    return <div className="text-center opacity-0" aria-hidden>--:--:--:--</div>;
  }

  if (isExpired) {
    return <div className="text-center font-bold">{expiredText || "Acara telah dimulai!"}</div>;
  }

  // The standard label-based box used by Horizontal, Vertical, Grid
  const TimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center justify-center p-[0.5em] min-w-[3.5em]">
      <div className="text-[1.5em] font-bold leading-none mb-[0.2em]">{value.toString().padStart(2, '0')}</div>
      <div className="text-[0.55em] uppercase tracking-wider opacity-80">{label}</div>
    </div>
  );

  // Boxed layout: each box has a background and border
  const BoxedTimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center justify-center p-[0.6em] min-w-[4em] bg-black/5 border border-current rounded-lg shadow-sm">
      <div className="text-[1.5em] font-bold leading-none mb-[0.2em]">{value.toString().padStart(2, '0')}</div>
      <div className="text-[0.45em] uppercase tracking-wider opacity-80">{label}</div>
    </div>
  );

  // Circle layout: each box is a perfect circle
  const CircleTimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center justify-center w-[4.5em] h-[4.5em] bg-transparent border-2 border-current rounded-full">
      <div className="text-[1.5em] font-bold leading-none">{value.toString().padStart(2, '0')}</div>
      <div className="text-[0.45em] uppercase tracking-wider opacity-80 mt-[0.1em]">{label}</div>
    </div>
  );

  const lDays = labels?.days || "Hari";
  const lHours = labels?.hours || "Jam";
  const lMinutes = labels?.minutes || "Menit";
  const lSeconds = labels?.seconds || "Detik";

  if (layout === COUNTDOWN_LAYOUTS.VERTICAL) {
    return (
      <div className="flex flex-col items-center justify-center gap-[1em]" style={{ fontSize: "inherit" }}>
        <TimeBox value={timeLeft.days} label={lDays} />
        <TimeBox value={timeLeft.hours} label={lHours} />
        <TimeBox value={timeLeft.minutes} label={lMinutes} />
        <TimeBox value={timeLeft.seconds} label={lSeconds} />
      </div>
    );
  }

  if (layout === COUNTDOWN_LAYOUTS.GRID) {
    return (
      <div className="grid grid-cols-2 gap-[1em] place-items-center" style={{ fontSize: "inherit" }}>
        <TimeBox value={timeLeft.days} label={lDays} />
        <TimeBox value={timeLeft.hours} label={lHours} />
        <TimeBox value={timeLeft.minutes} label={lMinutes} />
        <TimeBox value={timeLeft.seconds} label={lSeconds} />
      </div>
    );
  }

  if (layout === COUNTDOWN_LAYOUTS.BOXED) {
    return (
      <div className="flex items-center justify-center gap-[0.5em] flex-wrap" style={{ fontSize: "inherit" }}>
        <BoxedTimeBox value={timeLeft.days} label={lDays} />
        <BoxedTimeBox value={timeLeft.hours} label={lHours} />
        <BoxedTimeBox value={timeLeft.minutes} label={lMinutes} />
        <BoxedTimeBox value={timeLeft.seconds} label={lSeconds} />
      </div>
    );
  }

  if (layout === COUNTDOWN_LAYOUTS.CIRCLE) {
    return (
      <div className="flex items-center justify-center gap-[0.5em] flex-wrap" style={{ fontSize: "inherit" }}>
        <CircleTimeBox value={timeLeft.days} label={lDays} />
        <CircleTimeBox value={timeLeft.hours} label={lHours} />
        <CircleTimeBox value={timeLeft.minutes} label={lMinutes} />
        <CircleTimeBox value={timeLeft.seconds} label={lSeconds} />
      </div>
    );
  }

  if (layout === COUNTDOWN_LAYOUTS.MINIMAL) {
    return (
      <div className="flex items-center justify-center gap-[0.2em] font-bold text-[1.5em]" style={{ fontSize: "inherit" }}>
        <span>{timeLeft.days.toString().padStart(2, '0')}</span><span className="opacity-50">:</span>
        <span>{timeLeft.hours.toString().padStart(2, '0')}</span><span className="opacity-50">:</span>
        <span>{timeLeft.minutes.toString().padStart(2, '0')}</span><span className="opacity-50">:</span>
        <span>{timeLeft.seconds.toString().padStart(2, '0')}</span>
      </div>
    );
  }

  // HORIZONTAL (Default)
  return (
    <div className="flex items-center justify-center gap-[0.2em] flex-wrap" style={{ fontSize: "inherit" }}>
      <TimeBox value={timeLeft.days} label={lDays} />
      <div className="text-[1.5em] font-bold opacity-50 mb-[1.2em]">:</div>
      <TimeBox value={timeLeft.hours} label={lHours} />
      <div className="text-[1.5em] font-bold opacity-50 mb-[1.2em]">:</div>
      <TimeBox value={timeLeft.minutes} label={lMinutes} />
      <div className="text-[1.5em] font-bold opacity-50 mb-[1.2em]">:</div>
      <TimeBox value={timeLeft.seconds} label={lSeconds} />
    </div>
  );
}
