"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { gsap, ScrollTrigger, initMotion, prefersReducedMotion } from "@/lib/motion";
import { ActionButton } from "@/components/ActionButton";
import { studio, images } from "@/lib/site-data";

const FRAME_COUNT = 180;

interface AnnotationCard {
  id: string;
  show: number;
  hide: number;
  tag: string;
  title: string;
  desc: string;
  metric: string;
  alignment: "left" | "right";
  hasCta?: boolean;
}

const ANNOTATION_CARDS: AnnotationCard[] = [
  {
    id: "card-architecture",
    show: 0.16,
    hide: 0.35,
    tag: "01 / ARCHITECTURE",
    title: "Monolithic Proportions & Light",
    desc: "Form following calm. Expansive glass envelopes, cantilevered volumes, and stone textures designed specifically for the Coimbatore climate.",
    metric: "Facade Engineering",
    alignment: "left",
  },
  {
    id: "card-foyer",
    show: 0.38,
    hide: 0.58,
    tag: "02 / SPATIAL FLOW",
    title: "Curated Partitions & Warmth",
    desc: "Spaces that breathe. Seamless architectural dividers create intimate functional zones without sacrificing open-concept serenity.",
    metric: "Custom Joinery",
    alignment: "right",
  },
  {
    id: "card-lounge",
    show: 0.61,
    hide: 0.82,
    tag: "03 / LIVING ARTISTRY",
    title: "Layered Materiality & Lighting",
    desc: "Warm ambient illumination, handpicked Italian marble surfaces, and bespoke acoustic accents executed with millimeter precision.",
    metric: "Turnkey Craftsmanship",
    alignment: "left",
  },
  {
    id: "card-legacy",
    show: 0.85,
    hide: 0.98,
    tag: "04 / FAMILY LEGACY",
    title: "Three Decades of Mastery",
    desc: "Over 30 years of family craftsmanship, executing residences from initial blueprint to final hand-finished detail.",
    metric: "Turnkey Delivery",
    alignment: "right",
    hasCta: true,
  },
];

// Module-level in-memory cache for loaded canvas frames across client navigations
const globalHeroFramesCache = new Map<string, HTMLImageElement[]>();

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const gradientScrimRef = useRef<HTMLDivElement>(null);
  const progressIndicatorRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);

  const framesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef<number>(-1);
  const prevVisibleIdsRef = useRef<string>("");

  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [visibleCards, setVisibleCards] = useState<string[]>([]);

  // Entrance animations for typography
  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-hero-fade]",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.4, stagger: 0.12, ease: "power3.out" },
      );
    },
    { scope: sectionRef },
  );

  const lastDimensionsRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  // Cover-fit canvas drawing function with high-quality smoothing & zero alpha overhead
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const img = framesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW: number;
    let drawH: number;

    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
    }

    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // Resize canvas with devicePixelRatio scaling & mobile address-bar buffer protection
  const resizeCanvas = useCallback(
    (force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = window.innerWidth;
      const h = window.innerHeight;

      const widthChanged = Math.abs(w - lastDimensionsRef.current.w) > 4;
      const heightChanged = Math.abs(h - lastDimensionsRef.current.h) > 75;

      if (force || widthChanged || heightChanged) {
        lastDimensionsRef.current = { w, h };
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      const frameToDraw = lastFrameRef.current >= 0 ? lastFrameRef.current : 0;
      drawFrame(frameToDraw);
    },
    [drawFrame],
  );

  // Screen size detection (Mobile/tablet < 1024px, Desktop >= 1024px)
  useEffect(() => {
    const checkScreen = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setIsInitialized(true);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Frame preloading: loads vertical frames on mobile and horizontal on desktop
  useEffect(() => {
    if (!isInitialized) return;

    const folder = isMobile ? "/frames-mobile" : "/frames";

    // Instant return if already loaded in memory
    const cached = globalHeroFramesCache.get(folder);
    if (cached && cached.length === FRAME_COUNT) {
      framesRef.current = cached;
      setLoadProgress(1);
      setLoaded(true);
      requestAnimationFrame(() => {
        resizeCanvas(true);
        drawFrame(0);
      });
      return;
    }

    setLoaded(false);
    setLoadProgress(0);

    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];
    let isCancelled = false;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();

      const onFrameReady = () => {
        if (isCancelled) return;
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);

        if (loadedCount === FRAME_COUNT) {
          globalHeroFramesCache.set(folder, imgs);
          setLoaded(true);
          requestAnimationFrame(() => {
            resizeCanvas(true);
            drawFrame(0);
          });
        }
      };

      img.onload = () => {
        if ("decode" in img) {
          img.decode().then(onFrameReady).catch(onFrameReady);
        } else {
          onFrameReady();
        }
      };
      img.onerror = onFrameReady;
      img.src = `${folder}/frame_${String(i).padStart(4, "0")}.jpg`;
      imgs.push(img);
    }
    framesRef.current = imgs;

    return () => {
      isCancelled = true;
    };
  }, [isMobile, isInitialized, resizeCanvas, drawFrame]);

  // Resize listener for canvas
  useEffect(() => {
    if (!isInitialized) return;

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isInitialized, resizeCanvas]);

  // GSAP Physics-based Scrubbing for both mobile & desktop
  useGSAP(
    () => {
      initMotion();
      if (!loaded || !sectionRef.current) return;

      ScrollTrigger.refresh();

      const frameObj = { frame: 0 };

      // Initialize frame to current scroll position
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = sectionRef.current.offsetHeight - window.innerHeight;
      const initialProgress =
        scrollableHeight > 0 ? Math.min(1, Math.max(0, -rect.top / scrollableHeight)) : 0;
      frameObj.frame = Math.min(FRAME_COUNT - 1, Math.floor(initialProgress * FRAME_COUNT));
      drawFrame(frameObj.frame);

      const tween = gsap.to(frameObj, {
        frame: FRAME_COUNT - 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: isMobile ? 0.35 : 0.8, // snappier touch scrub on mobile, momentum glide on desktop
          onUpdate: (self) => {
            const progress = self.progress;

            // Direct DOM hero title fade-out in first 8% of scroll
            if (heroTextRef.current) {
              const opacity = Math.max(0, 1 - progress / 0.08);
              heroTextRef.current.style.opacity = String(opacity);
              heroTextRef.current.style.pointerEvents = opacity < 0.05 ? "none" : "auto";
              heroTextRef.current.style.transform = `translateY(${progress * -35}px)`;
            }

            if (gradientScrimRef.current) {
              const opacity = Math.max(0, 1 - progress / 0.08);
              gradientScrimRef.current.style.opacity = String(opacity);
            }

            // Direct DOM scroll HUD update
            if (progressIndicatorRef.current) {
              progressIndicatorRef.current.style.transform = `scaleY(${progress})`;
            }

            // Toggle annotation cards (only trigger setState when visible set actually changes)
            const newVisible: string[] = [];
            for (const card of ANNOTATION_CARDS) {
              if (progress >= card.show && progress <= card.hide) {
                newVisible.push(card.id);
              }
            }
            const newIds = newVisible.sort().join(",");
            if (newIds !== prevVisibleIdsRef.current) {
              prevVisibleIdsRef.current = newIds;
              setVisibleCards(newVisible);
            }
          },
        },
        onUpdate: () => {
          // Runs on every animation frame during the smoothed momentum catch-up
          const frameIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(frameObj.frame)));
          if (frameIndex !== lastFrameRef.current) {
            lastFrameRef.current = frameIndex;
            drawFrame(frameIndex);
            if (progressTextRef.current) {
              progressTextRef.current.innerText = `${String(frameIndex + 1).padStart(3, "0")} / ${FRAME_COUNT}`;
            }
          }
        },
      });

      return () => {
        tween.kill();
      };
    },
    { scope: sectionRef, dependencies: [isMobile, loaded] },
  );

  return (
    <section
      ref={sectionRef}
      style={{ height: isMobile ? "300vh" : "400vh" }}
      className="relative w-full bg-ink"
    >
      {/* Sticky viewport pinned while scrolling */}
      <div
        className="sticky top-0 z-0 h-screen h-[100dvh] w-full overflow-hidden bg-ink"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      >
        {/* Base fallback before frames load */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url(${isMobile ? "/frames-mobile/frame_0001.jpg" : "/frames/frame_0001.jpg"})`,
            opacity: loaded ? 0 : 1,
          }}
        />

        {/* Scroll-driven canvas sequence */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          style={{
            willChange: "contents",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
            opacity: loaded ? 1 : 0,
          }}
        />

        {/* Frame preloader overlay */}
        {!loaded && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-ink/80 backdrop-blur-sm transition-opacity duration-700">
            <div className="flex w-64 max-w-[85vw] flex-col gap-3">
              <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.26em] text-background/80">
                <span>Walkthrough</span>
                <span className="tabular font-mono text-bronze">{Math.round(loadProgress * 100)}%</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-background/15">
                <div
                  className="h-full bg-bronze transition-all duration-150 ease-out"
                  style={{ width: `${Math.round(loadProgress * 100)}%` }}
                />
              </div>
              <p className="text-center text-[0.6rem] uppercase tracking-[0.2em] text-background/50">
                Curating spatial sequence
              </p>
            </div>
          </div>
        )}

        {/* Minimal Scroll HUD */}
        {loaded && (
          <div className="pointer-events-none absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 sm:flex md:right-6">
            <div className="relative h-24 w-[2px] overflow-hidden bg-background/20">
              <div
                ref={progressIndicatorRef}
                className="absolute left-0 top-0 h-full w-full origin-top bg-bronze"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
            <span
              ref={progressTextRef}
              className="font-mono text-[0.58rem] tracking-[0.24em] text-background/60 [writing-mode:vertical-rl]"
            >
              001 / {FRAME_COUNT}
            </span>
          </div>
        )}

        {/* Dynamic Storytelling Annotation Cards with glassmorphism */}
        {loaded &&
          ANNOTATION_CARDS.map((card) => {
            const isVisible = visibleCards.includes(card.id);
            return (
              <div
                key={card.id}
                className={`absolute z-20 w-[calc(100%-3rem)] max-w-[15rem] rounded-xl border border-white/20 bg-black/45 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:max-w-xs sm:rounded-2xl sm:p-5 md:max-w-sm ${
                  card.alignment === "left"
                    ? "bottom-24 left-4 sm:left-6 md:bottom-20 md:left-14"
                    : "bottom-24 right-4 sm:right-6 md:bottom-20 md:right-14"
                } ${
                  isVisible
                    ? "pointer-events-auto translate-y-0 opacity-100 scale-100"
                    : "pointer-events-none translate-y-8 opacity-0 scale-95"
                }`}
              >
                <div className="mb-2 sm:mb-3 flex items-center justify-between border-b border-white/15 pb-1.5 sm:pb-2">
                  <span className="text-[0.5rem] sm:text-[0.6rem] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-bronze">
                    {card.tag}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-1.5 py-0.5 text-[0.46rem] sm:text-[0.55rem] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/85">
                    {card.metric}
                  </span>
                </div>
                <h3 className="mb-1 sm:mb-1.5 font-display text-sm sm:text-xl md:text-2xl font-semibold leading-tight text-white">
                  {card.title}
                </h3>
                <p className="text-[0.62rem] sm:text-xs font-light leading-snug sm:leading-relaxed text-white/85">
                  {card.desc}
                </p>
                {card.hasCta && (
                  <div className="mt-3 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5">
                    <ActionButton href="#contact" tone="invert" size="sm">
                      Start your project
                    </ActionButton>
                    <ActionButton href="/projects" tone="invert" size="sm">
                      Explore work
                    </ActionButton>
                  </div>
                )}
              </div>
            );
          })}

        {/* Ambient bottom gradient for 100% text legibility without tinting the house or sky */}
        <div
          ref={gradientScrimRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500"
          style={{ willChange: "opacity" }}
        />

        {/* Refined Luxury Hero Intro (Anchored safely above bottom floating actions) */}
        <div
          ref={heroTextRef}
          data-hero-content
          className="relative mx-auto flex h-full max-w-[1200px] flex-col items-center justify-end px-4 pb-20 sm:pb-28 md:pb-16 text-center transition-opacity duration-300 md:px-12"
        >
          {/* Eyebrow badge: sleek, slim, non-duplicative, guaranteed single-line */}
          <div
            data-hero-fade
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[0.55rem] sm:text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-md shadow-sm whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-bronze animate-pulse shrink-0" />
            <span>Spatial Walkthrough</span>
            <span className="hidden sm:inline text-white/40">·</span>
            <span className="hidden sm:inline text-white/75">Est. {studio.founded}</span>
          </div>

          {/* Signature Headline: bold, crisp, drop-shadowed for contrast */}
          <h1
            data-hero-fade
            className="mt-2.5 sm:mt-4 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.08] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)] max-w-4xl"
          >
            Architecture in Motion
          </h1>

          {/* Poetic Tagline */}
          <p
            data-hero-fade
            className="mt-1.5 sm:mt-3 max-w-md text-xs sm:text-sm md:text-base font-light tracking-wide text-white/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]"
          >
            <span className="font-display italic">"{studio.tagline}"</span>
            <span className="hidden sm:inline"> — Turnkey residences & commercial spaces</span>
          </p>

          {/* Action CTAs: stack on mobile, row on larger screens */}
          <div data-hero-fade className="mt-4 sm:mt-5 flex w-full max-w-xs flex-col items-stretch justify-center gap-2.5 sm:max-w-none sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
            <ActionButton href="/projects" tone="invert" size="responsive" className="w-full justify-center sm:w-auto sm:justify-start">
              Explore our work
            </ActionButton>
            <ActionButton href="#contact" tone="invert" size="responsive" className="w-full justify-center sm:w-auto sm:justify-start">
              Start your project
            </ActionButton>
          </div>

          {/* Scroll prompt pill — hidden on mobile (overlaps floating actions) */}
          <div
            data-hero-fade
            className="mt-5 hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1 backdrop-blur-md shadow-sm whitespace-nowrap sm:inline-flex"
          >
            <span className="text-[0.58rem] uppercase tracking-[0.2em] text-white/90 font-medium">
              Scroll to step inside
            </span>
            <ArrowDown className="h-2.5 w-2.5 animate-bounce text-bronze" strokeWidth={2} />
          </div>
        </div>
      </div>
    </section>
  );
}
