"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, History, User, Users } from "lucide-react";
import ShinyText from "@/components/ShinyText";

import {
  DEFAULT_TEAM_YEAR,
  facultyCoordinator,
  teamByYear,
  teamYears,
} from "@/data/team";

export default function TeamPage() {
  const [selectedYear, setSelectedYear] = useState(DEFAULT_TEAM_YEAR);

  const activeTeam = teamByYear[selectedYear] || teamByYear[DEFAULT_TEAM_YEAR];
  const isCurrentBatch = activeTeam.isCurrent;
  const { leadership, domainLeads } = activeTeam;

  return (
    <main className="relative min-h-screen text-white">

      {/* =========================================================
          PAGE INTRO
      ========================================================= */}

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-20 md:pt-44">

        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors duration-200 hover:text-[#59C4F7]"
        >
          <ArrowLeft size={14} strokeWidth={1.7} />
          Back home
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-4xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <Users
              size={15}
              strokeWidth={1.7}
              className="text-[#59C4F7]"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#59C4F7]">
              MLSC × SU · Team
            </span>
          </div>

          <h1 className="text-5xl font-bold leading-[0.94] tracking-[-0.055em] md:text-7xl">
            People behind
            <br />
            <ShinyText text="the community." speed={3} />
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            A student-led team working together to create spaces
            where students can learn, build, experiment and grow.
          </p>

        </motion.header>

        {/* =======================================================
            COMPACT YEAR SELECTOR (PAST MEMBERS)
        ======================================================= */}

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-3"
            role="group"
            aria-label="Past Members academic year selector"
          >
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-white/60">
              <History
                size={13}
                strokeWidth={1.8}
                className="text-[#59C4F7]"
              />
              <span>Past Members</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {teamYears.map((yearOption) => {
                const isSelected = selectedYear === yearOption.id;

                return (
                  <button
                    key={yearOption.id}
                    type="button"
                    onClick={() => setSelectedYear(yearOption.id)}
                    aria-pressed={isSelected}
                    className={`
                      inline-flex items-center gap-2
                      border px-3.5 py-2
                      text-[10px] font-black uppercase tracking-[0.16em]
                      transition-colors duration-200
                      ${
                        isSelected
                          ? "border-[#59C4F7] bg-[#59C4F7] text-[#02050B]"
                          : "border-white/[0.12] bg-[#07111D]/80 text-white/70 hover:border-[#59C4F7]/45 hover:text-white"
                      }
                    `}
                  >
                    <span>{yearOption.label}</span>
                    <span
                      className={`text-[8px] font-bold tracking-[0.14em] ${
                        isSelected ? "text-[#02050B]/75" : "text-white/40"
                      }`}
                    >
                      {yearOption.shortStatus}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            aria-live="polite"
            className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/60"
          >
            <span
              className={`h-1.5 w-1.5 ${
                isCurrentBatch ? "bg-[#59C4F7]" : "bg-white/40"
              }`}
            />
            <span className="text-[#59C4F7]">{activeTeam.label}</span>
            <span className="text-white/30">·</span>
            <span>{activeTeam.status}</span>
          </div>
        </div>

      </section>


      {/* =========================================================
          01 — FACULTY COORDINATOR (PERSISTENT ACROSS ALL YEARS)
      ========================================================= */}

      <section className="border-y border-white/[0.08]">

        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">

          <SectionHeading
            number="01"
            title="Faculty Coordinator"
          />

          <div className="mt-10 flex justify-center">

            <FacultyCard
              person={facultyCoordinator}
            />

          </div>

        </div>

      </section>


      {/* =========================================================
          YEAR-SWITCHED TEAM SECTIONS
      ========================================================= */}

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedYear}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* =====================================================
              02 — LEADERSHIP
          ===================================================== */}

          <section>

            <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">

              <div className="flex flex-wrap items-center justify-between gap-4">
                <SectionHeading
                  number="02"
                  title="Leadership"
                />

                <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/45">
                  {activeTeam.label} · {activeTeam.status}
                </span>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75">
                The student leadership team responsible for coordinating
                the community and bringing different domains together.
              </p>


              {/* =================================================
                  CHAIRS
              ================================================= */}

              <div className="mt-10 flex flex-wrap justify-center gap-5">

                {leadership.chairs.map((person, index) => (
                  <LeadershipCard
                    key={person.id || index}
                    person={person}
                    featured
                    useEnhancedCard={isCurrentBatch}
                  />
                ))}

              </div>


              {/* CONNECTOR */}

              <div className="relative mx-auto h-12 w-px bg-white/[0.10]">

                <span
                  className="
                    absolute bottom-0 left-1/2
                    h-2 w-2
                    -translate-x-1/2
                    bg-[#59C4F7]
                  "
                />

              </div>


              {/* =================================================
                  VICE CHAIRS
              ================================================= */}

              <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">

                {leadership.viceChairs.map((person, index) => (
                  <LeadershipCard
                    key={person.id || index}
                    person={person}
                    useEnhancedCard={isCurrentBatch}
                  />
                ))}

              </div>

            </div>

          </section>


          {/* =====================================================
              03 — DOMAIN LEADERSHIP
          ===================================================== */}

          <section className="border-y border-white/[0.08]">

            <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">

              <SectionHeading
                number="03"
                title="Domain Leadership"
              />

              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75">
                {isCurrentBatch ? "Eight domains." : "Seven domains."} One community. Each domain is driven by
                student leaders who create experiences, projects and
                opportunities for the community.
              </p>


              {/* DOMAIN LIST */}

              <div className="mx-auto mt-12 max-w-[1080px] space-y-6">

                {domainLeads.map((domain, index) => (
                  <DomainTeam
                    key={domain.id || index}
                    domain={domain}
                    index={index}
                    useEnhancedCard={isCurrentBatch}
                  />
                ))}

              </div>

            </div>

          </section>

        </motion.div>
      </AnimatePresence>


      {/* =========================================================
          CLOSING
      ========================================================= */}

      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >

          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#59C4F7]">
            MLSC × SU
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-[0.98] tracking-[-0.045em] md:text-6xl">
            Different roles.
            <br />
            <span className="text-[#59C4F7]">
              One community.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-7 text-white/35 md:text-base">
            Every person contributes to making MLSC × SU a place
            where ideas become skills and skills become impact.
          </p>

        </motion.div>

      </section>

    </main>
  );
}


/* =============================================================
   ROLE BADGE
============================================================= */

const ROLE_BADGE_STYLES = {
  Chair:
    "border-[#59C4F7]/55 bg-[#59C4F7]/15 text-[#7DD3FC]",
  "Vice Chair":
    "border-[#3E7BFA]/55 bg-[#3E7BFA]/15 text-[#93C5FD]",
  Lead:
    "border-[#59C4F7]/30 bg-[#59C4F7]/[0.07] text-[#59C4F7]",
  "Co Lead":
    "border-white/15 bg-white/[0.04] text-white/65",
  "Co-Lead":
    "border-white/15 bg-white/[0.04] text-white/65",
};

function RoleBadge({ role, legacy = false, isDomain = false }) {
  if (legacy) {
    if (isDomain) {
      return (
        <span
          className={`
            text-[7px]
            font-black
            uppercase
            tracking-[0.2em]
            ${role === "Lead" ? "text-[#59C4F7]" : "text-white/25"}
          `}
        >
          {role}
        </span>
      );
    }

    return (
      <span className="text-[8px] font-black uppercase tracking-[0.22em] text-[#59C4F7]">
        {role}
      </span>
    );
  }

  const tone =
    ROLE_BADGE_STYLES[role] || ROLE_BADGE_STYLES["Co Lead"];

  return (
    <span
      className={`
        inline-flex w-fit items-center
        border px-2 py-0.5
        text-[8px] font-black uppercase tracking-[0.18em]
        leading-tight sm:text-[9px]
        ${tone}
      `}
    >
      {role}
    </span>
  );
}


/* =============================================================
   MEMBER IMAGE / FALLBACK PLACEHOLDER
============================================================= */

function getInitials(name = "") {
  const parts = name
    .replace(/\./g, " ")
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function MemberImage({ src, alt, transitionClass = "duration-500" }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`
          h-full
          w-full
          object-cover
          transition-transform
          ${transitionClass}
          group-hover:scale-[1.025]
        `}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — profile photo unavailable`}
      className="
        relative flex h-full w-full flex-col
        items-center justify-center gap-2
        bg-[radial-gradient(circle_at_50%_30%,rgba(89,196,247,0.12),rgba(7,17,29,0.95)_70%)]
        text-center
      "
    >
      <div className="flex h-14 w-14 items-center justify-center border border-[#59C4F7]/25 bg-[#050C16]/80">
        <span className="text-sm font-black tracking-[0.12em] text-[#59C4F7]/80">
          {getInitials(alt)}
        </span>
      </div>

      <span className="inline-flex items-center gap-1 text-[8px] font-bold uppercase tracking-[0.2em] text-white/30">
        <User size={10} strokeWidth={1.7} />
        Photo soon
      </span>
    </div>
  );
}


/* =============================================================
   SECTION HEADING
============================================================= */

function SectionHeading({ number, title }) {
  return (
    <div className="flex items-center gap-5">

      <span className="text-[10px] font-black tracking-[0.25em] text-[#59C4F7]/50">
        {number}
      </span>

      <span className="h-px w-8 bg-[#59C4F7]/40" />

      <h2 className="text-[11px] font-black uppercase tracking-[0.28em] text-white/85">
        {title}
      </h2>

    </div>
  );
}


/* =============================================================
   FACULTY CARD
============================================================= */

function FacultyCard({ person }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="
        group
        w-full
        max-w-[330px]
        overflow-hidden
        border
        border-[#59C4F7]/30
        bg-[#07111D]
      "
    >

      <div className="aspect-[4/4.3] overflow-hidden bg-[#0B1724]">

        <MemberImage
          src={person.image}
          alt={person.name}
          transitionClass="duration-700"
        />

      </div>

      <div className="p-5">

        <span className="text-[8px] font-black uppercase tracking-[0.22em] text-[#59C4F7]">
          {person.role}
        </span>

        <h3 className="mt-2 text-xl font-black tracking-[-0.035em] text-white">
          {person.name}
        </h3>

        {person.description && (
          <p className="mt-3 text-[11px] leading-5 text-white/75">
            {person.description}
          </p>
        )}

      </div>

    </motion.article>
  );
}


/* =============================================================
   LEADERSHIP CARD
============================================================= */

function LeadershipCard({ person, featured = false, useEnhancedCard = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className={`
        group
        w-full
        overflow-hidden
        border
        border-white/[0.10]
        bg-[#07111D]
        transition-colors
        duration-300
        hover:border-[#59C4F7]/35
        ${featured ? "max-w-[280px]" : "max-w-[235px]"}
      `}
    >

      <div
        className={`
          overflow-hidden
          bg-[#0B1724]
          ${featured ? "aspect-[4/4.1]" : "aspect-[4/3.1]"}
        `}
      >

        <MemberImage
          src={person.image}
          alt={person.name}
        />

      </div>

      <div className="p-4">

        <RoleBadge role={person.role} legacy={!useEnhancedCard} />

        <h3
          className={`
            mt-2
            font-bold
            tracking-[-0.025em]
            text-white/85
            ${featured ? "text-xl" : "text-base"}
          `}
        >
          {person.name}
        </h3>

        {useEnhancedCard && person.department && (
          <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
            {person.department}
          </p>
        )}

      </div>

    </motion.article>
  );
}


/* =============================================================
   DOMAIN TEAM
============================================================= */

function DomainTeam({ domain, index, useEnhancedCard = false }) {
  const people = [
    ...(domain.leads || []),
    ...(domain.coLeads || []),
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.025,
      }}
      className="overflow-hidden border border-white/[0.09] bg-[#050C16]"
    >
      {/* Domain Header */}
      <div className="border-b border-white/[0.08] px-5 py-5 md:px-6">
        <div className="flex items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[8px] font-black tracking-[0.2em] text-[#59C4F7]/45">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="h-px w-5 bg-[#59C4F7]/30" />

              <span className="text-[8px] font-black uppercase tracking-[0.22em] text-[#59C4F7]">
                Domain
              </span>
            </div>

            <h3 className="mt-2 text-xl font-black tracking-[-0.035em] text-white md:text-2xl">
              {domain.domain}
            </h3>

            {domain.description && (
              <p className="mt-2 max-w-xl text-[13px] leading-5 text-white/75">
                {domain.description}
              </p>
            )}
          </div>

          <span className="hidden text-[8px] font-bold uppercase tracking-[0.18em] text-white/12 md:block">
            MLSC × SU
          </span>
        </div>
      </div>

      {/* Domain Members */}
      <div className="flex flex-wrap bg-[#050C16]">
        {people.map((person, personIndex) => (
          <DomainPerson
            key={person.id || personIndex}
            person={person}
            domainName={domain.domain}
            useEnhancedCard={useEnhancedCard}
          />
        ))}
      </div>
    </motion.article>
  );
}


/* =============================================================
   DOMAIN PERSON
============================================================= */

function DomainPerson({ person, domainName, useEnhancedCard = false }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25 }}
      className="
        group
        w-1/2
        border-r
        border-t
        border-white/[0.07]
        bg-[#050C16]
        p-3
        sm:w-1/3
        md:w-1/4
        md:p-4
      "
    >

      {/* IMAGE */}

      <div className="aspect-square overflow-hidden bg-[#07111D]">

        <MemberImage
          src={person.image}
          alt={person.name}
        />

      </div>


      {/* INFO */}

      <div className="pt-3">

        <RoleBadge
          role={person.role}
          legacy={!useEnhancedCard}
          isDomain
        />

        <h4
          className={`
            mt-1.5 text-xs font-bold tracking-[-0.01em] text-white/85 md:text-sm
            ${useEnhancedCard ? "break-words leading-snug" : "truncate text-white/75"}
          `}
        >
          {person.name}
        </h4>

        {useEnhancedCard && (person.department || domainName) && (
          <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/45">
            {person.department || domainName}
          </p>
        )}

      </div>

    </motion.div>
  );
}
