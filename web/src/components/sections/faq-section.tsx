"use client";

import React, { useState } from "react";
import { FAQ } from "@/lib/mock-data";

export function FaqSection() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-10">FAQ</h2>
        <div className="space-y-4">
          {FAQ.map((item, i) => (
            <FaqItem key={i} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = React.useId();
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-secondary/30 transition"
        aria-expanded={open}
        aria-controls={`faq-${id}`}
      >
        <span className="text-sm font-medium">{question}</span>
        <span className={["transition-transform", open ? "rotate-180" : ""].join(" ")}>
          ▾
        </span>
      </button>
      {open && (
        <div id={`faq-${id}`} className="px-6 pb-4 text-sm text-muted-foreground border-t border-border">
          {answer}
        </div>
      )}
    </div>
  );
}
