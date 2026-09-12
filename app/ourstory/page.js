"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowDown,
  Sparkles,
  ArrowUpRight,
  Images,
  X,
} from "lucide-react";

import ShinyText from "@/components/ShinyText";
import { memories } from "@/data/memories";
import { story } from "@/data/story";

export default function OurStoryPage() {
  const [showMemories, setShowMemories] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);

  /*
   * Lock background scrolling while Memories or
   * the full-screen image viewer is open.
   */
  useEffect(() => {
    const isOpen = showMemories || selectedMemory;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showMemories, selectedMemory]);

  /*
   * ESC key:
   * - If an image is open -> close image first
   * - Otherwise -> close Memories gallery
   */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (selectedMemory) {
        setSelectedMemory(null);
      } else if (showMemories) {
        setShowMemories(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showMemories, selectedMemory]);

  return (
    <main className="relative min-h-screen text-white">
      {/* =========================================================
          HEADER
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-36 md:px-8 md:pt-44">
        <Link
          href="/"
          className="
            mb-12
            inline-flex
            items-center
            gap-2
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.18em]
            text-white/85
            transition-colors
            duration-200
            hover:text-[#59C4F7]
          "
        >
          <ArrowLeft size={14} strokeWidth={1.7} />
          Back home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <Sparkles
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
              MLSC × SU · Our Story
            </span>
          </div>

          <h1
            className="
              text-5xl
              font-bold
              leading-[0.95]
              tracking-[-0.05em]
              md:text-7xl
            "
          >
            From an idea
            <br />
            <ShinyText text="to a community." speed={3} />
          </h1>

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
            Every community has a beginning. Discover how MLSC × SU
            has grown through learning, collaboration and the students
            who continue to shape it.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="
            mt-12
            flex
            items-center
            gap-3
            text-[9px]
            uppercase
            tracking-[0.3em]
            text-white/25
          "
        >
          <ArrowDown size={14} />
          Our journey through time
        </motion.div>
      </section>

      {/* =========================================================
          TIMELINE
      ========================================================= */}
      <section className="border-y border-white/[0.06]">
        <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
          <div className="relative">
            <div
              className="
                absolute
                bottom-0
                left-[19px]
                top-0
                w-px
                bg-gradient-to-b
                from-[#1688F5]/40
                via-[#1688F5]/20
                to-transparent
                md:left-1/2
                md:-translate-x-1/2
              "
            />

            {story.map((item, index) => (
              <StoryItem
                key={`${item.year}-${index}`}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          MEMORIES
      ========================================================= */}
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              flex
              flex-col
              gap-10
              md:flex-row
              md:items-end
              md:justify-between
            "
          >
            <div>
              <div className="flex items-center gap-5">
                

                <span className="h-px w-8 bg-[#59C4F7]/40" />

                <span
                  className="
                    text-[11px]
                    font-black
                    uppercase
                    tracking-[0.28em]
                    text-white/85
                  "
                >
                  Memories
                </span>
              </div>

              <h2
                className="
                  mt-7
                  text-4xl
                  font-bold
                  leading-[0.98]
                  tracking-[-0.045em]
                  md:text-6xl
                "
              >
                Moments we
                <br />
                <span className="text-[#59C4F7]">
                  remember.
                </span>
              </h2>

              <p
                className="
                  mt-6
                  max-w-xl
                  text-sm
                  leading-7
                  text-white/60
                  md:text-base
                "
              >
                A collection of moments, people and memories that
                became part of the MLSC × SU journey.
              </p>
            </div>

            {/* VIEW MEMORIES BUTTON */}
            <button
              type="button"
              onClick={() => setShowMemories(true)}
              className="
                group
                inline-flex
                shrink-0
                items-center
                gap-3
                border
                border-[#59C4F7]/35
                bg-[#071321]
                px-5
                py-3.5
                text-[10px]
                font-black
                uppercase
                tracking-[0.18em]
                text-white/80
                transition-colors
                duration-300
                hover:border-[#59C4F7]/60
                hover:text-white
              "
            >
              <Images
                size={15}
                strokeWidth={1.7}
                className="text-[#59C4F7]"
              />

              View Memories

              <ArrowUpRight
                size={14}
                strokeWidth={1.7}
                className="text-white/45"
              />
            </button>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          PRESENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
        <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
          <div>
            <p
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.3em]
                text-[#59C4F7]
              "
            >
              Today
            </p>
          </div>

          <div>
            <h2
              className="
                text-3xl
                font-semibold
                tracking-tight
                md:text-5xl
              "
            >
              The story is still
              <span className="text-[#59C4F7]">
                {" "}
                being written.
              </span>
            </h2>

            <p
              className="
                mt-7
                max-w-2xl
                text-base
                leading-8
                text-white/75
              "
            >
              MLSC × SU isn't defined only by its past.
              Every workshop, project, event and student who
              joins the community becomes part of what comes next.
            </p>

            <Link
              href="/events"
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-2
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-white/50
                transition
                hover:text-white
              "
            >
              Explore what's happening

              <ArrowUpRight
                size={14}
                className="
                  transition
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          MEMORIES GALLERY OVERLAY
      ========================================================= */}
      <AnimatePresence>
        {showMemories && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-[100]
              overflow-y-auto
              bg-[#02050B]/[0.97]
              backdrop-blur-xl
            "
          >
            {/* GALLERY HEADER */}
            <div
              className="
                sticky
                top-0
                z-20
                border-b
                border-white/[0.08]
                bg-[#02050B]/95
                backdrop-blur-xl
              "
            >
              <div
                className="
                  mx-auto
                  flex
                  h-[72px]
                  max-w-7xl
                  items-center
                  justify-between
                  px-5
                  md:px-8
                "
              >
                <div className="flex items-center gap-4">
                  <span
                    className="
                      text-[10px]
                      font-black
                      uppercase
                      tracking-[0.25em]
                      text-[#59C4F7]
                    "
                  >
                    MLSC × SU
                  </span>

                  <span className="h-px w-6 bg-white/15" />

                  <span
                    className="
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.2em]
                      text-white/45
                    "
                  >
                    Memories
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowMemories(false)}
                  aria-label="Close memories"
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    border
                    border-white/10
                    text-white/55
                    transition-colors
                    duration-200
                    hover:border-[#59C4F7]/40
                    hover:text-white
                  "
                >
                  <X size={17} strokeWidth={1.7} />
                </button>
              </div>
            </div>

            {/* GALLERY CONTENT */}
            <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
              <div
                className="
                  grid
                  grid-cols-2
                  gap-3
                  md:grid-cols-3
                  md:gap-5
                  lg:grid-cols-4
                "
              >
                {memories.map((memory, index) => (
                  <MemoryCard
                    key={memory.id || index}
                    memory={memory}
                    index={index}
                    onClick={() => setSelectedMemory(memory)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          FULL-SCREEN IMAGE VIEWER
      ========================================================= */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-[200]
              flex
              items-center
              justify-center
              bg-black/95
              p-4
              md:p-10
            "
            onClick={() => setSelectedMemory(null)}
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setSelectedMemory(null)}
              aria-label="Close image"
              className="
                absolute
                right-5
                top-5
                z-20
                flex
                h-10
                w-10
                items-center
                justify-center
                border
                border-white/15
                bg-black/30
                text-white/70
                transition-colors
                duration-200
                hover:border-[#59C4F7]/50
                hover:text-white
                md:right-8
                md:top-8
              "
            >
              <X size={18} strokeWidth={1.7} />
            </button>

            {/* IMAGE */}
            <motion.img
              initial={{
                opacity: 0,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.98,
              }}
              transition={{ duration: 0.3 }}
              src={selectedMemory.image}
              alt="MLSC × SU memory"
              onClick={(event) => event.stopPropagation()}
              className="
                max-h-[90vh]
                max-w-[95vw]
                object-contain
                md:max-h-[88vh]
                md:max-w-[90vw]
              "
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

/* =============================================================
   STORY ITEM
============================================================= */

function StoryItem({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.25,
      }}
      transition={{ duration: 0.7 }}
      className="
        relative
        mb-20
        last:mb-0
        md:mb-28
      "
    >
      {/* DESKTOP */}
      <div
        className="
          hidden
          md:grid
          md:grid-cols-[1fr_80px_1fr]
          md:items-start
        "
      >
        <div className={isEven ? "pr-12 text-right" : ""}>
          {isEven && <StoryContent item={item} />}
        </div>

        <div className="relative flex justify-center">
          <div
            className="
              relative
              z-10
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-[#1688F5]/30
              bg-[#061326]
              shadow-[0_0_25px_rgba(8,117,225,0.15)]
            "
          >
            <div
              className="
                h-2
                w-2
                rounded-full
                bg-[#59C4F7]
                shadow-[0_0_10px_#59C4F7]
              "
            />
          </div>
        </div>

        <div className={!isEven ? "pl-12" : ""}>
          {!isEven && <StoryContent item={item} />}
        </div>
      </div>

      {/* MOBILE */}
      <div className="relative pl-14 md:hidden">
        <div
          className="
            absolute
            left-0
            top-0
            z-10
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-[#1688F5]/30
            bg-[#061326]
          "
        >
          <div
            className="
              h-2
              w-2
              rounded-full
              bg-[#59C4F7]
            "
          />
        </div>

        <StoryContent item={item} />
      </div>
    </motion.article>
  );
}

/* =============================================================
   STORY CONTENT
============================================================= */

function StoryContent({ item }) {
  return (
    <div>
      <span
        className="
          text-4xl
          font-bold
          tracking-[-0.04em]
          text-[#1688F5]/70
        "
      >
        {item.year}
      </span>

      <p
        className="
          mt-4
          text-[9px]
          font-semibold
          uppercase
          tracking-[0.25em]
          text-[#59C4F7]
        "
      >
        {item.highlight}
      </p>

      <h2
        className="
          mt-2
          text-2xl
          font-semibold
          tracking-tight
          text-white
          md:text-3xl
        "
      >
        {item.title}
      </h2>

      <p
        className="
          mt-4
          text-sm
          leading-7
          text-white/75
        "
      >
        {item.description}
      </p>
    </div>
  );
}

/* =============================================================
   MEMORY CARD
============================================================= */

function MemoryCard({ memory, index, onClick }) {
  return (
    <motion.button
      type="button"
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
        delay: index * 0.035,
      }}
      onClick={onClick}
      className="
        group
        relative
        overflow-hidden
        bg-[#07111D]
        text-left
        focus:outline-none
        focus-visible:ring-1
        focus-visible:ring-[#59C4F7]
      "
    >
      <img
        src={memory.image}
        alt="MLSC × SU memory"
        className="
          block
          aspect-[4/3]
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-[1.035]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-black/0
          transition-colors
          duration-300
          group-hover:bg-black/10
        "
      />
    </motion.button>
  );
}