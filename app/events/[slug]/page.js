import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CalendarDays,
  Check,
  Clock,
  ImageIcon,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";

import { events } from "@/data/events";
import EventImage from "@/components/EventImage";
import ZoomableImage from "@/components/ZoomableImage";

const SUPPORTED_IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function assetExists(publicUrl) {
  if (!publicUrl || !publicUrl.startsWith("/")) return false;
  const relative = decodeURIComponent(publicUrl.replace(/^\/+/, ""));
  return fs.existsSync(path.join(process.cwd(), "public", relative));
}

function getGalleryImagesFromFolder(publicFolderUrl) {
  if (!publicFolderUrl || !publicFolderUrl.startsWith("/")) return [];
  const relative = decodeURIComponent(publicFolderUrl.replace(/^\/+/, ""));
  const absoluteDir = path.join(process.cwd(), "public", relative);
  if (!fs.existsSync(absoluteDir)) return [];

  const normalizedBase = publicFolderUrl.replace(/\/+$/, "");
  return fs
    .readdirSync(absoluteDir, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile()) return false;
      const ext = path.extname(entry.name).toLowerCase();
      return SUPPORTED_IMAGE_EXTENSIONS.has(ext);
    })
    .map((entry) => entry.name)
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    )
    .map((filename) => `${normalizedBase}/${encodeURIComponent(filename)}`);
}

function padSection(num) {
  return String(num).padStart(2, "0");
}

export function generateStaticParams() {
  return events.map((event) => ({
    slug: event.slug,
  }));
}

export default async function EventPage({ params }) {
  const { slug } = await params;

  const event = events.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  const formattedDate = new Date(event.date).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const aboutParagraphs = Array.isArray(event.about)
    ? event.about
    : [
        event.about ||
          event.description ||
          "An immersive session bringing curious minds together to learn, build, and connect.",
      ];

  const hasGalleryFolder = Boolean(event.galleryFolder);
  const folderGallery = hasGalleryFolder
    ? getGalleryImagesFromFolder(event.galleryFolder)
    : [];
  const hasGallery =
    event.status === "Completed" &&
    (hasGalleryFolder || event.gallery?.length > 0);

  const sectionKeys = [
    "about",
    event.status === "Upcoming" ? "eligibility" : null,
    "learnings",
    event.rounds?.length > 0 ? "rounds" : null,
    event.schedule?.length > 0 ? "schedule" : null,
    event.winners?.length > 0 ? "winners" : null,
    event.acknowledgments ? "acknowledgments" : null,
    event.outcomes?.length > 0 ? "outcomes" : null,
    hasGallery ? "gallery" : null,
  ].filter(Boolean);

  const sectionNumber = Object.fromEntries(
    sectionKeys.map((key, index) => [key, padSection(index + 1)])
  );

  return (
    <main className="relative min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-36 md:px-8 md:pt-40">

        {/* Back */}
        <Link
          href="/events"
          className="mb-12 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors duration-200 hover:text-[#59C4F7]"
        >
          <ArrowLeft size={14} strokeWidth={1.7} />
          All events
        </Link>

        {/* ================= HERO ================= */}
        <section className="grid gap-14 lg:grid-cols-[1.05fr_0.75fr] lg:items-start">

          {/* LEFT */}
          <div>
            {/* Category / Status */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="border border-[#59C4F7]/30 bg-[#59C4F7]/[0.07] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.22em] text-[#59C4F7]">
                {event.category || "Event"}
              </span>

              <span className="h-px w-6 bg-white/15" />

              <span
                className={`text-[9px] font-bold uppercase tracking-[0.22em] ${
                  event.status === "Upcoming"
                    ? "text-[#59C4F7]"
                    : "text-white/25"
                }`}
              >
                {event.status}
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-7 max-w-4xl text-5xl font-bold leading-[0.94] tracking-[-0.055em] md:text-7xl">
              {event.title}
            </h1>

            {/* Optional Theme */}
            {event.theme && (
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#59C4F7]">
                Theme · {event.theme}
              </p>
            )}

            {/* Description */}
            {event.description && (
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                {event.description}
              </p>
            )}

            {/* Basic Information */}
            <div className="mt-10 border-y border-white/[0.08]">
              <InfoRow
                icon={<CalendarDays size={16} strokeWidth={1.6} />}
                label="Date"
                value={formattedDate}
              />

              {event.time && (
                <InfoRow
                  icon={<Clock size={16} strokeWidth={1.6} />}
                  label="Time"
                  value={event.time}
                />
              )}

              {event.location && (
                <InfoRow
                  icon={<MapPin size={16} strokeWidth={1.6} />}
                  label="Location"
                  value={event.location}
                />
              )}

              {event.organizedBy && (
                <InfoRow
                  icon={<Users size={16} strokeWidth={1.6} />}
                  label="Host"
                  value={event.organizedBy}
                />
              )}

              {event.association && (
                <InfoRow
                  icon={<Building2 size={16} strokeWidth={1.6} />}
                  label="With"
                  value={event.association}
                />
              )}
            </div>

            {/* Optional Key Stats */}
            {event.stats?.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
                {event.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[#02050B] px-5 py-5"
                  >
                    <p className="text-2xl font-bold tracking-[-0.04em] text-[#59C4F7] md:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Register */}
            {event.status === "Upcoming" && (
              event.registrationLink ? (
                <a
                  href={event.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex items-center gap-3 bg-[#59C4F7] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#02050B] transition-colors hover:bg-[#70CFFF]"
                >
                  Register for Event

                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ) : (
                <div className="mt-9 inline-flex items-center gap-3 border border-white/20 bg-white/[0.04] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.12em] text-white/50">
                  <span>Registrations Opening Soon</span>
                </div>
              )
            )}
          </div>

          {/* RIGHT — POSTER */}
          <div className="lg:pt-3">
            <div className="overflow-hidden border border-white/[0.10] bg-[#071321] flex justify-center items-center">
              {event.image ? (
                event.coverMeta ? (
                  <EventImage
                    src={event.image}
                    alt={`${event.title} - ${event.coverMeta.label}`}
                    label={event.coverMeta.label}
                    filename={event.coverMeta.filename}
                    indexLabel="01 · Cover"
                    exists={assetExists(event.image)}
                    className="w-full h-auto object-contain"
                    placeholderClassName="aspect-[4/5]"
                  />
                ) : (
                  <ZoomableImage
                    src={event.image}
                    alt={event.title}
                    className="w-full h-auto object-contain"
                  />
                )
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/20">
                    MLSC × SU
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-white/75">
              <span>MLSC × SU</span>
              <span>{event.category || "Event"}</span>
            </div>
          </div>
        </section>

        {/* ================= CONTENT ================= */}
        <div className="mt-28 border-t border-white/[0.08]">

          {/* ABOUT */}
          <ContentSection
            number={sectionNumber.about}
            label="About the Event"
            title={event.theme ? `${event.theme}.` : "Why this event?"}
          >
            <div className="max-w-3xl space-y-5">
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-8 text-white/75">
                  {paragraph}
                </p>
              ))}
            </div>
          </ContentSection>

          {/* ELIGIBILITY */}
          {event.status === "Upcoming" && (
            <ContentSection
              number={sectionNumber.eligibility}
              label="Eligibility"
              title="Who can participate?"
            >
              <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2">
                {(Array.isArray(event.eligibility) && event.eligibility.length > 0
                  ? event.eligibility
                  : typeof event.eligibility === 'string' && event.eligibility.trim().length > 0
                  ? [event.eligibility]
                  : [
                  "Open to students of Siddhartha University.",
                  "Students interested in the topic can participate.",
                  "No prior experience is required.",
                  "Participants should register before the event."
                ]).map((item, index) => {
                  const text = typeof item === 'object' && item !== null
                    ? (item.title ? `${item.title}: ${item.description || ''}` : item.description || JSON.stringify(item))
                    : item;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 border-b border-white/[0.07] pb-4"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#59C4F7]/30 text-[#59C4F7]">
                        <Check size={11} strokeWidth={2} />
                      </span>

                      <p className="text-sm leading-6 text-white/75">
                        {text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </ContentSection>
          )}

          {/* LEARNINGS / OBJECTIVES */}
          <ContentSection
            number={sectionNumber.learnings}
            label={
              event.learningsMeta?.label ||
              (event.status === "Upcoming" ? "What You'll Learn" : "What We Covered")
            }
            title={
              event.learningsMeta?.title ||
              (event.status === "Upcoming" ? "Take something with you." : "Key takeaways.")
            }
          >
            <div className="grid gap-4 md:grid-cols-2">
              {(event.learnings?.length > 0 ? event.learnings : (
                event.status === "Upcoming" ? [
                  "Understand the fundamentals of the topic.",
                  "Gain practical exposure through hands-on activities.",
                  "Learn how the concepts are used in real-world projects.",
                  "Build confidence by applying what you learn."
                ] : [
                  "Explored foundational concepts and modern technologies.",
                  "Engaged in hands-on problem solving and activities.",
                  "Discovered real-world applications and industry use cases.",
                  "Built technical confidence through interactive learning."
                ]
              )).map((learning, index) => {
                const isObj = typeof learning === "object" && learning !== null;
                const title = isObj ? learning.title : null;
                const desc = isObj ? (learning.description || learning.title) : learning;

                return (
                  <div
                    key={index}
                    className="border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-[#59C4F7]/25"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-[10px] font-black tracking-[0.15em] text-[#59C4F7]">
                        0{index + 1}
                      </span>

                      <div className="space-y-1">
                        {title && title !== desc && (
                          <h4 className="text-sm font-semibold text-white">
                            {title}
                          </h4>
                        )}
                        <p className="text-sm leading-6 text-white/75">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ContentSection>

          {/* ROUNDS */}
          {event.rounds?.length > 0 && (
            <ContentSection
              number={sectionNumber.rounds}
              label="Competition Format"
              title="Three progressive rounds."
            >
              {event.progression?.length > 0 && (
                <div className="mb-8 flex flex-wrap items-center gap-3 border border-[#59C4F7]/20 bg-[#59C4F7]/[0.04] px-5 py-4">
                  {event.progression.map((step, index) => (
                    <div key={step} className="flex items-center gap-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
                        {step}
                      </span>
                      {index < event.progression.length - 1 && (
                        <ArrowRight
                          size={14}
                          strokeWidth={1.8}
                          className="shrink-0 text-[#59C4F7]"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="grid gap-4 lg:grid-cols-3">
                {event.rounds.map((round) => (
                  <div
                    key={round.number}
                    className="flex flex-col border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-[#59C4F7]/25"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#59C4F7]">
                        Round {round.number}
                      </span>
                      <span className="border border-[#59C4F7]/30 bg-[#59C4F7]/[0.07] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#59C4F7]">
                        {round.marks}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold tracking-[-0.03em] text-white">
                      {round.title}
                    </h3>

                    <p className="mt-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/55">
                      <Clock size={12} strokeWidth={1.8} className="text-[#59C4F7]" />
                      {round.time}
                    </p>

                    <p className="mt-4 text-sm leading-6 text-white/75">
                      {round.summary}
                    </p>

                    {round.topics?.length > 0 && (
                      <div className="mt-5 border-t border-white/[0.07] pt-5">
                        <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/50">
                          {round.topicsLabel || "Topics"}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {round.topics.map((topic) => (
                            <span
                              key={topic}
                              className="border border-white/[0.10] bg-white/[0.02] px-2.5 py-1 text-[10px] text-white/75"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {round.problems?.length > 0 && (
                      <div className="mt-5 border-t border-white/[0.07] pt-5">
                        <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/50">
                          {round.problemsLabel || "Problems"}
                        </p>
                        <ol className="space-y-2.5">
                          {round.problems.map((problem, pIndex) => (
                            <li
                              key={problem}
                              className="flex items-start gap-3 text-sm leading-5 text-white/75"
                            >
                              <span className="mt-0.5 text-[10px] font-black tracking-[0.1em] text-[#59C4F7]">
                                {pIndex + 1}.
                              </span>
                              <span>{problem}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ContentSection>
          )}

          {/* SCHEDULE */}
          {event.schedule?.length > 0 && (
            <ContentSection
              number={sectionNumber.schedule}
              label="Event Schedule"
              title="How the day unfolded."
            >
              <div className="border-y border-white/[0.08]">
                {event.schedule.map((slot, index) => (
                  <div
                    key={index}
                    className="grid gap-2 border-b border-white/[0.07] py-4 last:border-b-0 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-6"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#59C4F7]">
                      {slot.time}
                    </span>
                    <span className="text-sm font-medium text-white/85">
                      {slot.activity}
                    </span>
                  </div>
                ))}
              </div>
            </ContentSection>
          )}

          {/* PARTICIPANTS & WINNERS */}
          {event.winners?.length > 0 && (
            <ContentSection
              number={sectionNumber.winners}
              label="Participants & Winners"
              title="Recognizing top performers."
            >
              {event.participantsSummary && (
                <p className="mb-8 max-w-3xl text-base leading-8 text-white/75">
                  {event.participantsSummary}
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                {event.winners.map((winner, index) => {
                  const isFirst = index === 0;
                  return (
                    <div
                      key={winner.roll}
                      className={`border p-6 transition-colors ${
                        isFirst
                          ? "border-[#59C4F7]/40 bg-[#59C4F7]/[0.06] hover:border-[#59C4F7]/65"
                          : "border-white/[0.08] bg-white/[0.02] hover:border-[#59C4F7]/25"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-[0.22em] text-[#59C4F7]">
                            {winner.place}
                          </span>
                          <h3 className="mt-2.5 text-xl font-bold tracking-[-0.03em] text-white">
                            {winner.name}
                          </h3>
                        </div>

                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center border ${
                            isFirst
                              ? "border-[#59C4F7]/45 bg-[#59C4F7]/15 text-[#59C4F7]"
                              : "border-white/[0.12] bg-white/[0.03] text-[#59C4F7]/80"
                          }`}
                        >
                          {isFirst ? (
                            <Trophy size={18} strokeWidth={1.7} />
                          ) : (
                            <Award size={18} strokeWidth={1.7} />
                          )}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-4 text-[11px] uppercase tracking-[0.16em] text-white/65">
                        <span>{winner.section}</span>
                        <span className="font-mono text-white/80">
                          {winner.roll}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ContentSection>
          )}

          {/* FACULTY ACKNOWLEDGMENTS */}
          {event.acknowledgments && (
            <ContentSection
              number={sectionNumber.acknowledgments}
              label="Faculty Acknowledgments"
              title="With gratitude."
            >
              {event.acknowledgments.faculty?.length > 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                  {event.acknowledgments.faculty.map((member) => (
                    <div
                      key={member.name}
                      className="border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-[#59C4F7]/25"
                    >
                      <h3 className="text-base font-bold tracking-[-0.02em] text-white">
                        {member.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/70">
                        {member.role}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {event.acknowledgments.message && (
                <blockquote className="mt-8 max-w-3xl border-l-2 border-[#59C4F7]/50 pl-6 text-sm leading-7 text-white/75">
                  {event.acknowledgments.message}
                </blockquote>
              )}
            </ContentSection>
          )}

          {/* EVENT OUTCOMES */}
          {event.outcomes?.length > 0 && (
            <ContentSection
              number={sectionNumber.outcomes}
              label="Event Outcomes"
              title="Lasting impact."
            >
              <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2">
                {event.outcomes.map((outcome, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 border-b border-white/[0.07] pb-4"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#59C4F7]/30 text-[#59C4F7]">
                      <Check size={11} strokeWidth={2} />
                    </span>

                    <p className="text-sm leading-6 text-white/75">
                      {outcome}
                    </p>
                  </div>
                ))}
              </div>

              {event.conclusion && (
                <p className="mt-8 max-w-3xl text-base leading-8 text-white/75">
                  {event.conclusion}
                </p>
              )}
            </ContentSection>
          )}

          {/* GALLERY */}
          {hasGallery && (
            <ContentSection
              number={sectionNumber.gallery}
              label="Event Gallery"
              title="Memories from the event."
            >
              {hasGalleryFolder ? (
                folderGallery.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {folderGallery.map((imgUrl, index) => (
                      <div
                        key={imgUrl}
                        className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-white/[0.08] bg-[#071321]"
                      >
                        <ZoomableImage
                          src={imgUrl}
                          alt={`${event.title} photo ${index + 1}`}
                          className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-dashed border-white/[0.10] bg-white/[0.015] px-6 py-16 text-center">
                    <ImageIcon
                      size={24}
                      strokeWidth={1.4}
                      className="mx-auto text-white/25"
                    />
                    <p className="mt-4 text-sm text-white/75">
                      No photographs uploaded yet.
                    </p>
                    <p className="mt-2 text-xs text-white/50">
                      Event photos will appear here once they are added.
                    </p>
                  </div>
                )
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {event.gallery.map((imgUrl, index) => (
                    <div
                      key={index}
                      className="overflow-hidden border border-white/[0.08] bg-[#071321] aspect-[4/3]"
                    >
                      <ZoomableImage
                        src={imgUrl}
                        alt={`${event.title} - Image ${index + 1}`}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              )}
            </ContentSection>
          )}
          
        </div>

        {/* ================= FINAL CTA ================= */}
        {event.status === "Upcoming" && (
          <section className="mt-24 border border-[#59C4F7]/20 bg-[#59C4F7]/[0.05] p-8 md:p-12">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#59C4F7]">
                  Ready to join?
                </p>

                <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] md:text-3xl">
                  Be part of the experience.
                </h2>
              </div>

              {event.registrationLink ? (
                <a
                  href={event.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-3 bg-[#59C4F7] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#02050B] transition-colors hover:bg-[#70CFFF]"
                >
                  Register Now
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ) : (
                <div className="inline-flex w-fit items-center gap-3 border border-white/20 bg-white/[0.04] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.12em] text-white/50">
                  <span>Registrations Opening Soon</span>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}


/* ================= COMPONENTS ================= */

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-5 border-b border-white/[0.07] py-5 last:border-b-0">
      <div className="text-[#59C4F7]">{icon}</div>

      <span className="w-20 shrink-0 text-[9px] font-bold uppercase tracking-[0.2em] text-white/65">
        {label}
      </span>

      <span className="text-sm text-white/75">
        {value}
      </span>
    </div>
  );
}


function ContentSection({ number, label, title, children }) {
  return (
    <section className="grid gap-8 border-b border-white/[0.08] py-16 md:grid-cols-[180px_1fr] md:gap-16 md:py-20">
      <div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black text-[#59C4F7]">
            {number}
          </span>

          <span className="h-px w-6 bg-[#59C4F7]/30" />
        </div>

        <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.25em] text-white/85">
          {label}
        </p>
      </div>

      <div>
        <h2 className="mb-7 text-3xl font-bold tracking-[-0.04em] md:text-4xl">
          {title}
        </h2>

        {children}
      </div>
    </section>
  );
}