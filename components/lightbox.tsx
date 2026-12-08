"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";

import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/icons";
import type { Photo } from "@/lib/site";
import { padNumber } from "@/lib/utils";

type LightboxProps = {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
};

export function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const [mounted, setMounted] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const isOpen = index !== null && Boolean(photos[index]);
  const activePhoto = isOpen ? photos[index as number] : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate(-1);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate(1);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const nodes = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      const focusable = Array.from(nodes).filter(
        (node) => node.getClientRects().length > 0,
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (
        event.shiftKey &&
        (current === first || !dialogRef.current.contains(current))
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen, onClose, onNavigate]);

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    onNavigate(dx < 0 ? 1 : -1);
  }

  if (!mounted) return null;

  const total = photos.length;
  const currentIndex = index as number;

  return createPortal(
    <AnimatePresence>
      {isOpen && activePhoto ? (
        <motion.div
          ref={dialogRef}
          key="lightbox"
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6"
          style={{ touchAction: "pan-y" }}
          role="dialog"
          aria-modal="true"
          aria-label={`摄影作品 ${currentIndex + 1} / ${total}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.24, ease: "easeOut" }}
        >
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-zoom-out bg-p5-black/95"
            onClick={onClose}
            tabIndex={-1}
            aria-label="关闭灯箱"
          />

          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            <div
              className="absolute inset-0 opacity-20 p5-stripes"
              aria-hidden
            />
            <div className="absolute inset-0 p5-grid-lines opacity-20" aria-hidden />
          </div>

          <motion.div
            className="relative z-10 flex max-h-[94svh] w-full max-w-5xl flex-col"
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 20 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.18 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="flex items-center justify-between gap-3 pb-3">
              <span className="bg-p5-red px-2.5 py-1.5 font-mono text-[9px] tracking-[0.22em] text-p5-white [transform:skewX(-8deg)]">
                <span className="inline-block [transform:skewX(8deg)]">
                  PHOTOGRAPHY / {padNumber(currentIndex + 1)}
                </span>
              </span>

              <div className="flex flex-none items-center gap-2">
                <button
                  type="button"
                  className="grid h-11 w-11 touch-manipulation place-items-center border-2 border-p5-white/25 bg-p5-black/70 text-p5-white transition-colors hover:border-p5-red hover:bg-p5-red"
                  onClick={() => onNavigate(-1)}
                  aria-label="上一张摄影作品"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="grid h-11 w-11 touch-manipulation place-items-center border-2 border-p5-white/25 bg-p5-black/70 text-p5-white transition-colors hover:border-p5-red hover:bg-p5-red"
                  onClick={() => onNavigate(1)}
                  aria-label="下一张摄影作品"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="ml-0.5 grid h-11 w-11 touch-manipulation place-items-center border-2 border-p5-white/25 bg-p5-black/70 text-p5-white transition-colors hover:border-p5-red hover:bg-p5-red"
                  onClick={onClose}
                  aria-label="关闭灯箱"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-fit max-w-full overflow-hidden border-[6px] border-p5-white bg-p5-black p-1.5 shadow-[12px_12px_0_0_#E60012] sm:p-2">
                <motion.img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  className="max-h-[70svh] w-auto max-w-full object-contain"
                  initial={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: reduceMotion ? 0.15 : 0.3,
                    ease: "easeOut",
                  }}
                  draggable={false}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-3">
              <p className="text-[11px] text-p5-grey">
                <span className="hidden sm:inline">
                  点击背景或按 Esc 关闭 · ← → 切换
                </span>
                <span className="sm:hidden">点击背景关闭 · 左右滑动切换</span>
              </p>
              <p className="flex-none font-mono text-[11px] tracking-[0.16em] text-p5-white/70">
                {padNumber(currentIndex + 1)} / {padNumber(total)}
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
