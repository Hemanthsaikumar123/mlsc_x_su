"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays } from "lucide-react";
import Link from "next/link";

import { events } from "@/data/events";
import EventCard from "@/components/EventCard";
import ShinyText from "@/components/ShinyText";

export default function EventsPage() {
  const upcoming = events.filter(
    (event) => event.status === "Upcoming"
  );

  const past = events.filter(
    (event) => event.status === "Completed"
  );

  return (
    <main className="relative min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-36 md:px-8 md:pt-44">

        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors duration-200 hover:text-[#59C4F7]"
        >
          <ArrowLeft size={14} strokeWidth={1.7} />
          Back home
        </Link>

        {/* =====================================================
            PAGE HEADER
        ===================================================== */}
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <CalendarDays
              size={15}
              strokeWidth={1.7}
              className="text-[#59C4F7]"
            />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.35em]
                text-[#59C4F7]
              "
            >
              MLSC × SU · Events
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
              text-5xl
              font-bold
              leading-[0.95]
              tracking-[-0.055em]
              text-white
              md:text-7xl
            "
          >
            Learn.
            <br />

            <ShinyText text="Build. Connect." speed={3} />
          </h1>

          {/* Description */}
          <p
            className="
              mt-7
              max-w-2xl
              text-base
              leading-8
              text-white/75
              md:text-lg
            "
          >
            From technical workshops to community sessions,
            explore the experiences that bring MLSC × SU
            together to learn, build and grow.
          </p>
        </motion.header>

        {/* =====================================================
            UPCOMING EVENTS
        ===================================================== */}
        <section className="mt-20">

          {/* Section heading */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 bg-[#59C4F7]" />

            <h2
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.3em]
                text-white/75
              "
            >
              Upcoming Events
            </h2>

            <span className="h-px w-10 bg-white/[0.08]" />
          </div>

          {upcoming.length > 0 ? (
            <div className="grid gap-4">
              {upcoming.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No upcoming events"
              description="We're preparing something new. Check back soon."
            />
          )}
        </section>

        {/* =====================================================
            PREVIOUS EVENTS
        ===================================================== */}
        <section className="mt-28">

          {/* Section heading */}
          <div className="mb-8 flex items-center gap-3">
            <CalendarDays
              size={14}
              strokeWidth={1.7}
              className="text-white/75"
            />

            <h2
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.3em]
                text-white/70
              "
            >
              Previous Events
            </h2>

            <span className="h-px w-10 bg-white/[0.07]" />
          </div>

          {past.length > 0 ? (
            <div className="grid gap-4">
              {past.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No previous events"
              description="Our event archive will appear here as the community grows."
            />
          )}
        </section>

      </div>
    </main>
  );
}

/* =============================================================
   EMPTY STATE
============================================================= */

function EmptyState({ title, description }) {
  return (
    <div
      className="
        border
        border-dashed
        border-white/[0.10]
        bg-white/[0.015]
        px-6
        py-20
        text-center
      "
    >
      <CalendarDays
        size={24}
        strokeWidth={1.4}
        className="mx-auto text-white/20"
      />

      <p className="mt-4 text-sm text-white/75">
        {title}
      </p>

      <p className="mt-2 text-xs text-white/75">
        {description}
      </p>
    </div>
  );
}