"use client";

import { useState } from "react";
import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

export default function LeadCapture() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="bg-paper py-20">
      <Container>
        <div className="flex flex-col items-center gap-8 rounded-3xl bg-white p-8 text-center ring-1 ring-line lg:flex-row lg:justify-between lg:p-12 lg:text-left">
          <Reveal className="max-w-md">
            <h2 className="font-display text-3xl font-bold tracking-tightest text-graphite">
              10% off your first pair.
            </h2>
            <p className="mt-2 text-mute">
              Join for early drops and the masah-certification news. UK &amp;
              GCC — email or WhatsApp.
            </p>
          </Reveal>
          {done ? (
            <p className="font-semibold text-cobaltDeep">
              You&apos;re in — check your inbox for the code.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setDone(true);
              }}
              className="flex w-full max-w-md items-center gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="h-12 flex-1 rounded-full border border-line bg-paper px-5 text-sm outline-none transition focus:border-cobalt"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-full bg-graphite px-6 text-sm font-semibold text-paper transition hover:bg-cobalt"
              >
                Get 10% off
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
