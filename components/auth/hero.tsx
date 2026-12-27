"use client";

import { useEffect, useState } from "react";
import { ChartColumn, Flag, ReceiptText, Wallet } from "lucide-react";
import { Mascot } from "./mascot";

// Urutannya sama dengan benda di dalam dompet (mascot.tsx).
const BENEFITS = [
  {
    label: "Wallet",
    icon: Wallet,
    title: "Semua saldo di satu tempat",
    text: "Cash, bank, dan e-wallet terjumlah otomatis.",
  },
  {
    label: "Transaksi",
    icon: ReceiptText,
    title: "Tahu uangmu habis ke mana",
    text: "Setiap transaksi tercatat per kategori.",
  },
  {
    label: "Budget",
    icon: ChartColumn,
    title: "Belanja sesuai rencana",
    text: "Bagi budget, lalu cek realisasinya.",
  },
  {
    label: "Goal",
    icon: Flag,
    title: "Nabung sampai tercapai",
    text: "Pasang target, lihat progresnya naik.",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  // Jangan mengalihkan perhatian saat form mulai diisi.
  useEffect(() => {
    const stop = (event: FocusEvent) => {
      if (event.target instanceof HTMLInputElement) setPlaying(false);
    };
    document.addEventListener("focusin", stop);
    return () => document.removeEventListener("focusin", stop);
  }, []);

  // Satu putaran, lalu kembali ke manfaat pertama dan berhenti.
  function next() {
    const last = active === BENEFITS.length - 1;
    setActive(last ? 0 : active + 1);
    if (last) setPlaying(false);
  }

  return (
    // Mobile: header diam (sticky), form bergulir menutupinya.
    <header className="sticky top-0 grid shrink-0 grid-cols-[11rem_minmax(0,1fr)] gap-x-2 overflow-hidden px-6 pt-7 text-primary-foreground lg:flex lg:h-dvh lg:flex-col lg:px-16 lg:pt-12">
      <p className="wordmark col-span-2 text-[2.5rem] leading-none font-bold tracking-[-0.04em] lg:text-[min(6rem,6vw)]">
        <span className="sr-only">MoneyPlan</span>
        <span aria-hidden className="flex items-center">
          M
          <svg viewBox="0 0 24 24" className="wordmark-coin mx-[0.03em] mt-[0.13em] size-[0.62em]">
            <circle cx="12" cy="12" r="10" strokeWidth="4" className="fill-white stroke-current" />
            <path d="M12 8v8" strokeWidth="3.5" strokeLinecap="round" className="stroke-current" />
          </svg>
          ney
          <span className="wordmark-stamp ml-[0.12em] rounded-lg bg-primary-foreground px-[0.16em] pt-[0.04em] pb-[0.12em] text-primary">
            Plan
          </span>
        </span>
      </p>

      <div className="mt-3 pb-4 lg:mt-10 lg:pb-0">
        {/* Semua manfaat ditumpuk di satu sel, jadi tingginya tidak berubah saat berganti. */}
        <div className="grid overflow-hidden">
          {BENEFITS.map(({ label, title, text }, i) => (
            <div
              key={label}
              data-state={i === active ? "active" : i < active ? "past" : "next"}
              className="benefit col-start-1 row-start-1"
            >
              <p className="text-lg leading-tight font-bold text-balance lg:text-4xl lg:tracking-tight">{title}</p>
              <p className="mt-1 text-sm leading-snug lg:mt-3 lg:text-xl">{text}</p>
            </div>
          ))}
        </div>

        <div
          role="group"
          aria-label="Manfaat MoneyPlan"
          className="mt-3 flex w-44 divide-x-2 divide-primary-foreground overflow-hidden rounded-lg border-2 border-primary-foreground lg:mt-6 xl:w-fit"
        >
          {BENEFITS.map(({ label, icon: Icon }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setPlaying(false);
              }}
              className="relative flex h-11 flex-1 items-center justify-center gap-2 text-sm font-bold outline-hidden transition-colors focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset aria-pressed:bg-white xl:px-4"
            >
              <Icon aria-hidden className="size-5" />
              <span className="sr-only xl:not-sr-only">{label}</span>
              {/* Garis waktu ini sekaligus timernya: saat animasinya selesai, pindah ke manfaat berikutnya. */}
              {playing && i === active && (
                <span
                  aria-hidden
                  onAnimationEnd={next}
                  className="benefit-timer absolute inset-x-0 bottom-0 h-1 bg-primary-foreground"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <Mascot
        item={active}
        className="w-full self-end lg:mt-auto lg:w-[min(30rem,100%,56vh)] lg:shrink-0 lg:self-center"
      />
    </header>
  );
}
