'use client';

import React, { useEffect, useRef, useState } from 'react';

const FRAMES = ['/art/eye-1.webp', '/art/eye-2.webp', '/art/eye-3.webp'];
const FILES = ['/eye.gif', '/art/eye.gif', '/eye.mp4', '/art/eye.mp4'];

// A full loop of a frame: hold the still, then dissolve into the next one.
const SEGMENT_MS = 1600;
const HOLD = 0.35;
// The fade runs over this share of the viewport height.
const FADE_SPAN = 0.9;

const smoothstep = (p: number) => p * p * (3 - 2 * p);

export default function EyeIntro({ frames = FRAMES }: { frames?: string[] }) {
    const rootRef = useRef<HTMLDivElement>(null);
    const imgRefs = useRef<HTMLImageElement[]>([]);
    const [file, setFile] = useState<string | null>(null);

    useEffect(() => {
        let dead = false;
        const test = (i: number) => {
            if (dead) return;
            if (i >= FILES.length) return;
            const el = document.createElement(FILES[i].endsWith('.mp4') ? 'video' : 'img') as HTMLVideoElement & HTMLImageElement;
            el.onload = () => {
                if (!dead) setFile(FILES[i]);
            };
            el.onerror = () => test(i + 1);
            el.src = FILES[i];
        };
        test(0);
        return () => {
            dead = true;
        };
    }, []);

    // Frame loop: one continuous requestAnimationFrame blend, so the eye never
    // stops between frames the way a timed swap does.
    useEffect(() => {
        if (file || frames.length < 2) return;
        let raf = 0;
        const start = performance.now();
        const total = SEGMENT_MS * frames.length;

        const loop = (now: number) => {
            const t = ((now - start) % total) / SEGMENT_MS;
            const i = Math.floor(t);
            const phase = t - i;
            const mix = phase < HOLD ? 0 : smoothstep((phase - HOLD) / (1 - HOLD));
            const next = (i + 1) % frames.length;

            imgRefs.current.forEach((img, k) => {
                const opacity = k === i ? 1 - mix : k === next ? mix : 0;
                img.style.opacity = String(opacity);
            });
            raf = requestAnimationFrame(loop);
        };

        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
    }, [file, frames]);

    // Scroll fade: measured target, then damped towards it every frame and
    // eased with smoothstep. Same curve as the deck's index.html.
    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let target = 0;
        let cur = 0;
        let ticking = false;

        const paint = (c: number) => {
            const e = smoothstep(c);
            el.style.opacity = String(1 - e);
            el.style.transform = `scale(${1 + e * 0.18})`;
            el.style.filter = `blur(${e * 14}px)`;
            el.style.visibility = c > 0.995 ? 'hidden' : 'visible';
        };

        const tick = () => {
            cur += (target - cur) * (reduce ? 1 : 0.09);
            if (Math.abs(target - cur) < 0.001) cur = target;
            paint(cur);
            if (cur !== target) requestAnimationFrame(tick);
            else ticking = false;
        };

        const measure = () => {
            const h = window.innerHeight * FADE_SPAN;
            target = Math.min(1, Math.max(0, window.scrollY / h));
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(tick);
            }
        };

        window.addEventListener('scroll', measure, { passive: true });
        window.addEventListener('resize', measure);
        measure();

        return () => {
            window.removeEventListener('scroll', measure);
            window.removeEventListener('resize', measure);
        };
    }, []);

    const isVideo = Boolean(file && file.endsWith('.mp4'));

    return (
        <div
            ref={rootRef}
            data-eye-intro=""
            className="fixed inset-0 z-[60] bg-black pointer-events-none overflow-hidden will-change-[opacity,transform,filter]"
            style={{ opacity: 1, transform: 'scale(1)' }}
            aria-hidden="true"
        >
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute inset-0">
                <div className="eye-layer relative w-full h-full">
                    {file && !isVideo && (
                        <img src={file} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    )}

                    {isVideo && (
                        <video
                            src={file as string}
                            autoPlay
                            muted
                            loop
                            playsInline
                            disablePictureInPicture
                            controlsList="nodownload nofullscreen noremoteplayback"
                            tabIndex={-1}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    )}

                    {!file &&
                        frames.map((src, i) => (
                            <img
                                key={src}
                                ref={(node) => {
                                    if (node) imgRefs.current[i] = node;
                                }}
                                src={src}
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover will-change-[opacity]"
                                style={{ opacity: i === 0 ? 1 : 0 }}
                            />
                        ))}
                </div>
                </div>
            </div>

            <div className="absolute inset-x-0 bottom-10 md:bottom-14 flex flex-col items-center gap-3 text-center px-6">
                <p className="font-mono text-[13px] md:text-[15px] tracking-[0.5em] text-white/70 uppercase">Everyone is watching</p>
                <p className="font-mono text-[11px] md:text-[12px] tracking-[0.5em] text-white/30 uppercase">Scroll to enter</p>
            </div>

            <div
                className="absolute inset-0 opacity-[0.18] pointer-events-none"
                style={{
                    background: 'linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.45) 50%)',
                    backgroundSize: '100% 3px',
                }}
            ></div>
        </div>
    );
}
