"use client";

import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { photos, type Photo } from "./content";
import { Img, Reveal } from "./parts";

const STORY_DURATION_SECONDS = 5;
const HOLD_THRESHOLD_MS = 240;

export type StorySlide =
  | {
      id: string;
      type: "image";
      photo: Photo;
    }
  | {
      id: string;
      type: "video";
      src: string;
      alt: string;
    };

export type StoryGroup = {
  id: string;
  title: string;
  timestamp: string;
  slides: readonly StorySlide[];
};

/* Example academy data: each card is a story group of image or video slides. */
export const academyStoryGroups = [
  {
    id: "portraits",
    title: "Portraits",
    timestamp: "2h",
    slides: [
      { id: "portrait-squad-seated", type: "image", photo: photos.portrait1 },
      { id: "portrait-boots-rail", type: "image", photo: photos.portrait2 },
    ],
  },
  {
    id: "dofa-league",
    title: "DOFA League",
    timestamp: "4h",
    slides: [
      {
        id: "dofa-video",
        type: "video",
        src: "/videos/dofaleage.mp4",
        alt: "DOFA League Highlights",
      },
      {
        id: "dofa-video-2",
        type: "video",
        src: "/videos/DofaleageStorie.mp4",
        alt: "DOFA League",
      },
    ],
  },
  {
    id: "camp-24-25",
    title: "Camp 24/25",
    timestamp: "8h",
    slides: [
      {
        id: "camp-video-1",
        type: "video",
        src: "/videos/camp2425Storie.mp4",
        alt: "Camp 24/25",
      },
      {
        id: "camp-video-2",
        type: "video",
        src: "/videos/camp2425Storie2.mp4",
        alt: "Camp 24/25",
      },
    ],
  },
  {
    id: "bare-foot",
    title: "Bare Foot",
    timestamp: "12h",
    slides: [
      {
        id: "bare-foot-video-1",
        type: "video",
        src: "/videos/bareFootStorie.mp4",
        alt: "Bare Foot",
      },
      {
        id: "bare-foot-video-2",
        type: "video",
        src: "/videos/bareFootStorie2.mp4",
        alt: "Bare Foot",
      },
    ],
  },
  {
    id: "yfl-league",
    title: "YFL League",
    timestamp: "18h",
    slides: [
      {
        id: "yfl-video-1",
        type: "video",
        src: "/videos/YFLleagueStorie.mp4",
        alt: "YFL League",
      },
      {
        id: "yfl-video-2",
        type: "video",
        src: "/videos/YFLleagueStorie2.mp4",
        alt: "YFL League",
      },
    ],
  },
  {
    id: "beach-sessions",
    title: "Beach Sessions",
    timestamp: "1d",
    slides: [
      {
        id: "beach-video",
        type: "video",
        src: "/videos/Beatchsession.mp4",
        alt: "Beach Sessions at Future Talents Academy",
      },
      {
        id: "beach-video-2",
        type: "video",
        src: "/videos/beachSessionStorie2.mp4",
        alt: "Beach Sessions",
      },
    ],
  },
] as const satisfies readonly StoryGroup[];

function StoryMedia({
  slide,
  active = false,
  thumbnail = false,
}: {
  slide: StorySlide;
  active?: boolean;
  thumbnail?: boolean;
}) {
  if (slide.type === "video") {
    return (
      <video
        className="h-full w-full object-cover"
        autoPlay={active || thumbnail}
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={slide.alt}
      >
        <source src={slide.src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    );
  }

  return (
    <Img
      photo={slide.photo}
      sizes={active ? "(max-width: 1024px) 100vw, 384px" : "(max-width: 768px) 50vw, 220px"}
      className="h-full w-full object-cover"
    />
  );
}

function StoryChrome({ group, index }: { group: StoryGroup; index: number }) {
  return (
    <>
      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(10,9,8,0.62)_0%,transparent_30%,transparent_50%,rgba(10,9,8,0.94)_100%)]" />
      <div className="absolute inset-x-3 top-3 z-20">
        <div className="h-0.5 overflow-hidden rounded-full bg-white/30">
          <span className="block h-full w-full rounded-full bg-white/90" />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-fta-gold/70 bg-black/45 font-display text-[0.55rem] font-bold tracking-[0.08em] text-fta-gold">
            FTA
          </span>
          <span className="truncate text-[0.6rem] font-semibold tracking-[0.04em] text-white/90">
            futuretalents.academy
          </span>
        </div>
      </div>
      <div className="absolute inset-x-4 bottom-4 z-20">
        <span className="p-meta mb-1 block text-fta-gold">
          Story {String(index + 1).padStart(2, "0")}
        </span>
        <h3
          className="p-h3 text-white"
          style={{ fontSize: "clamp(0.95rem, 1.45vw, 1.2rem)", lineHeight: 1.15 }}
        >
          {group.title}
        </h3>
      </div>
    </>
  );
}

function StoryThumbnail({
  group,
  index,
  onOpen,
}: {
  group: StoryGroup;
  index: number;
  onOpen: () => void;
}) {
  return (
    <Reveal delay={(index % 3) * 80} className="min-w-0">
      <motion.button
        type="button"
        layoutId={`academy-story-${group.id}`}
        onClick={onOpen}
        className="p-media p-media-hover group relative block aspect-[9/16] w-full overflow-hidden rounded-[1.4rem] border border-white/10 text-left shadow-[0_18px_50px_rgba(0,0,0,0.28)]"
        aria-label={`Open ${group.title} story`}
      >
        <div className="p-media-tone absolute inset-0">
          <StoryMedia slide={group.slides[0]} thumbnail />
        </div>
        <StoryChrome group={group} index={index} />
      </motion.button>
    </Reveal>
  );
}

function StoryPeek({ group }: { group: StoryGroup }) {
  return (
    <div
      className="p-media relative aspect-[9/16] w-full max-w-sm scale-75 overflow-hidden rounded-[1.5rem] opacity-50 shadow-2xl"
      aria-hidden="true"
    >
      <div className="p-media-tone absolute inset-0">
        <StoryMedia slide={group.slides[0]} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/45" />
      <span className="p-h3 absolute inset-x-5 bottom-5 text-white">{group.title}</span>
    </div>
  );
}

export function AcademyStoryViewer({
  groups = academyStoryGroups,
}: {
  groups?: readonly StoryGroup[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeStoryGroupIndex, setActiveStoryGroupIndex] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const progress = useMotionValue(0);
  const progressAnimationRef = useRef<ReturnType<typeof animate> | null>(null);
  const pointerDownAtRef = useRef<number | null>(null);

  const closeModal = useCallback(() => {
    progressAnimationRef.current?.stop();
    setIsPaused(false);
    setIsModalOpen(false);
  }, []);

  const goToNext = useCallback(() => {
    const currentGroup = groups[activeStoryGroupIndex];
    if (!currentGroup) return closeModal();

    setIsPaused(false);
    if (activeSlideIndex < currentGroup.slides.length - 1) {
      setActiveSlideIndex((index) => index + 1);
      return;
    }

    if (activeStoryGroupIndex < groups.length - 1) {
      setActiveStoryGroupIndex((index) => index + 1);
      setActiveSlideIndex(0);
      return;
    }

    closeModal();
  }, [activeSlideIndex, activeStoryGroupIndex, closeModal, groups]);

  const goToPrevious = useCallback(() => {
    setIsPaused(false);
    if (activeSlideIndex > 0) {
      setActiveSlideIndex((index) => index - 1);
      return;
    }

    if (activeStoryGroupIndex > 0) {
      const previousGroupIndex = activeStoryGroupIndex - 1;
      setActiveStoryGroupIndex(previousGroupIndex);
      setActiveSlideIndex(groups[previousGroupIndex].slides.length - 1);
    }
  }, [activeSlideIndex, activeStoryGroupIndex, groups]);

  const openStory = useCallback((groupIndex: number) => {
    setActiveStoryGroupIndex(groupIndex);
    setActiveSlideIndex(0);
    setIsPaused(false);
    setIsModalOpen(true);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    progress.set(0);
    const playback = animate(progress, 1, {
      duration: STORY_DURATION_SECONDS,
      ease: "linear",
      onComplete: goToNext,
    });
    progressAnimationRef.current = playback;

    return () => playback.stop();
  }, [activeSlideIndex, activeStoryGroupIndex, goToNext, isModalOpen, progress]);

  useEffect(() => {
    const playback = progressAnimationRef.current;
    if (!playback) return;
    if (isPaused) playback.pause();
    else playback.play();
  }, [isPaused]);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") {
        progressAnimationRef.current?.stop();
        goToPrevious();
      }
      if (event.key === "ArrowRight") {
        progressAnimationRef.current?.stop();
        goToNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeModal, goToNext, goToPrevious, isModalOpen]);

  const beginHold = (event: ReactPointerEvent<HTMLButtonElement>) => {
    pointerDownAtRef.current = performance.now();
    event.currentTarget.setPointerCapture(event.pointerId);
    progressAnimationRef.current?.pause();
    setIsPaused(true);
  };

  const finishHold = (
    event: ReactPointerEvent<HTMLButtonElement>,
    navigate: () => void,
  ) => {
    const startedAt = pointerDownAtRef.current;
    pointerDownAtRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const wasTap = startedAt !== null && performance.now() - startedAt < HOLD_THRESHOLD_MS;
    setIsPaused(false);

    if (wasTap) {
      progressAnimationRef.current?.stop();
      navigate();
    } else {
      progressAnimationRef.current?.play();
    }
  };

  const cancelHold = () => {
    pointerDownAtRef.current = null;
    setIsPaused(false);
    progressAnimationRef.current?.play();
  };

  if (groups.length === 0) return null;

  const activeStoryGroup = groups[activeStoryGroupIndex] ?? groups[0];
  const activeSlide = activeStoryGroup.slides[activeSlideIndex] ?? activeStoryGroup.slides[0];
  const previousStoryGroup = groups[(activeStoryGroupIndex - 1 + groups.length) % groups.length];
  const nextStoryGroup = groups[(activeStoryGroupIndex + 1) % groups.length];

  return (
    <LayoutGroup id="academy-story-viewer">
      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {groups.map((group, index) => (
          <StoryThumbnail
            key={group.id}
            group={group}
            index={index}
            onOpen={() => openStory(index)}
          />
        ))}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeStoryGroup.title} story viewer`}
          >
            <button
              type="button"
              onClick={closeModal}
              className="fixed right-4 top-4 z-[60] grid size-11 place-items-center rounded-full border border-white/20 bg-black/45 text-3xl font-light leading-none text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close stories"
            >
              &times;
            </button>

            <div className="grid h-full w-full items-center lg:grid-cols-[minmax(0,1fr)_24rem_minmax(0,1fr)] lg:gap-4 lg:px-8">
              <div className="hidden min-w-0 justify-end lg:flex">
                <StoryPeek group={previousStoryGroup} />
              </div>

              <motion.article
                layoutId={`academy-story-${activeStoryGroup.id}`}
                className="relative h-[100svh] w-screen overflow-hidden bg-black shadow-2xl lg:h-auto lg:w-full lg:max-w-sm lg:aspect-[9/16] lg:rounded-[1.5rem]"
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                onContextMenu={(event) => event.preventDefault()}
              >
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={`${activeStoryGroup.id}-${activeSlide.id}`}
                    className="absolute inset-0"
                    initial={{ opacity: 0.35, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <StoryMedia slide={activeSlide} active />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.68)_0%,transparent_25%,transparent_58%,rgba(0,0,0,0.82)_100%)]" />

                <div className="pointer-events-none absolute inset-x-3 top-3 z-30 flex gap-1.5">
                  {activeStoryGroup.slides.map((slide, index) => (
                    <span
                      key={slide.id}
                      className={`relative h-0.5 flex-1 overflow-hidden rounded-full ${
                        index < activeSlideIndex ? "bg-white" : "bg-white/30"
                      }`}
                    >
                      {index === activeSlideIndex && (
                        <motion.span
                          className="absolute inset-0 origin-left bg-white"
                          style={{ scaleX: progress }}
                        />
                      )}
                    </span>
                  ))}
                </div>

                <header className="pointer-events-none absolute inset-x-4 top-7 z-30 flex items-center gap-3 text-white">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-fta-gold/80 bg-black/45 font-display text-[0.65rem] font-bold tracking-[0.08em] text-fta-gold">
                    FTA
                  </span>
                  <span className="min-w-0 truncate text-xs font-semibold tracking-[0.02em]">
                    futuretalents.academy
                  </span>
                  <time className="text-xs text-white/60">{activeStoryGroup.timestamp}</time>
                </header>

                <div className="pointer-events-none absolute inset-x-6 bottom-7 z-30 text-white">
                  <span className="p-meta mb-2 block text-fta-gold">
                    {activeSlideIndex + 1} / {activeStoryGroup.slides.length}
                  </span>
                  <h2 className="p-h2 text-white">{activeStoryGroup.title}</h2>
                </div>

                <button
                  type="button"
                  className="absolute inset-y-0 left-0 z-20 w-[30%] cursor-w-resize touch-manipulation bg-transparent"
                  aria-label="Previous story slide"
                  onPointerDown={beginHold}
                  onPointerUp={(event) => finishHold(event, goToPrevious)}
                  onPointerCancel={cancelHold}
                  onClick={(event) => {
                    if (event.detail === 0) {
                      progressAnimationRef.current?.stop();
                      goToPrevious();
                    }
                  }}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 z-20 w-[70%] cursor-e-resize touch-manipulation bg-transparent"
                  aria-label="Next story slide"
                  onPointerDown={beginHold}
                  onPointerUp={(event) => finishHold(event, goToNext)}
                  onPointerCancel={cancelHold}
                  onClick={(event) => {
                    if (event.detail === 0) {
                      progressAnimationRef.current?.stop();
                      goToNext();
                    }
                  }}
                />
              </motion.article>

              <div className="hidden min-w-0 justify-start lg:flex">
                <StoryPeek group={nextStoryGroup} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
