/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, X } from 'lucide-react';
import {
  ASSETS,
  CASES,
  PROFILE,
  SceneMode,
  computeHeroFit,
  computePose,
  formatCaseCounter,
  wrapCaseIndex,
} from '@/lib/haldoren-scene';

function BadgeCard({
  badgeRef,
  hitRef,
  onHitEnter,
  isMobileClone = false,
}: {
  badgeRef?: React.RefObject<HTMLDivElement | null>;
  hitRef?: React.RefObject<HTMLDivElement | null>;
  onHitEnter?: () => void;
  isMobileClone?: boolean;
}) {
  return (
    <div
      ref={badgeRef}
      className={isMobileClone ? 'badge' : 'badge pre'}
      aria-hidden="true"
    >
      <img
        src={ASSETS.badge}
        alt=""
        referrerPolicy="no-referrer"
        draggable={false}
      />
      <div className="card">
        <h4>
          {PROFILE.cardHeadingTop}
          <br />
          {PROFILE.cardHeadingBottom}
        </h4>
        <div className="yr">2026</div>
        <div className="role">{PROFILE.cardRole}</div>
        <div
          className="ph"
          style={{ backgroundImage: `url("${ASSETS.cut}")` }}
        />
        <div className="row">
          <span>NAME</span>
          <b>{PROFILE.fullName}</b>
        </div>
        <div className="row">
          <span>FOCUS</span>
          <b>{PROFILE.focus}</b>
        </div>
        <div className="row">
          <span>EMAIL</span>
          <b>{PROFILE.email}</b>
        </div>
      </div>
      <div
        ref={hitRef}
        className="hit"
        onPointerEnter={onHitEnter}
      />
    </div>
  );
}

export default function HaldorenHero() {
  const [mode, setMode] = useState<SceneMode>('hero');
  const [caseIndex, setCaseIndex] = useState(0);
  const [drawer, setDrawer] = useState<'contacts' | 'discuss' | null>(null);
  const [copied, setCopied] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const scriptRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const hitRef = useRef<HTMLDivElement>(null);
  const casePlateRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLImageElement | null)[]>(
    CASES.map(() => null),
  );

  const mWmRef = useRef<SVGSVGElement>(null);
  const mScriptRef = useRef<HTMLDivElement>(null);
  const mBadgeWrapRef = useRef<HTMLDivElement>(null);
  const mBadgeRef = useRef<HTMLDivElement>(null);

  const tagRefs = useRef<(HTMLElement | null)[]>([null, null, null]);
  const hintRef = useRef<HTMLDivElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const descKeyRef = useRef<HTMLDivElement>(null);
  const descTextRef = useRef<HTMLParagraphElement>(null);
  const descNumRef = useRef<HTMLDivElement>(null);

  const modeRef = useRef<SceneMode>('hero');
  const caseIdxRef = useRef(0);
  const busyRef = useRef(false);
  const enteredRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const wheelLockRef = useRef(false);
  const swayAnimRef = useRef<Animation | null>(null);
  const mSwayAnimRef = useRef<Animation | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const d = useCallback((ms: number) => (reducedMotionRef.current ? 0 : ms), []);

  const place = useCallback((targetMode: SceneMode) => {
    const frame = frameRef.current;
    const stage = stageRef.current;
    if (!frame || !stage) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const ticketHeight = ticketRef.current?.offsetHeight || 140;
    const descHeight = descRef.current?.offsetHeight || 80;
    const p = computePose(targetMode, W, H, ticketHeight, descHeight);

    frame.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.s})`;

    if (p.isMobile) {
      frame.classList.add('m-fade');
      frame.classList.remove('d-fade');
    } else {
      frame.classList.add('d-fade');
      frame.classList.remove('m-fade');
    }

    const isCase = targetMode === 'case';
    frame.classList.toggle('m-case', isCase);
    stage.classList.toggle('m-case', isCase);

    if (!p.isMobile && targetMode === 'hero') {
      const fit = computeHeroFit(p, W, H);
      if (badgeRef.current) {
        badgeRef.current.style.left = `${fit.badgeLeft}px`;
        badgeRef.current.style.top = `${fit.badgeTop}px`;
      }
      if (scriptRef.current) {
        scriptRef.current.style.left = `${fit.scriptLeft}px`;
      }
    }

    if (p.isMobile) {
      const mbadgeWidth = mBadgeWrapRef.current?.offsetWidth || W * 0.27;
      document.documentElement.style.setProperty(
        '--mbs',
        String(mbadgeWidth / 582),
      );
      document.documentElement.style.setProperty('--th', `${ticketHeight}px`);
    }
  }, []);

  const startSway = useCallback(() => {
    if (reducedMotionRef.current) return;
    swayAnimRef.current?.cancel();
    mSwayAnimRef.current?.cancel();

    if (badgeRef.current) {
      swayAnimRef.current = badgeRef.current.animate(
        [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
        {
          duration: 3200,
          iterations: Infinity,
          direction: 'alternate',
          easing: 'ease-in-out',
        },
      );
    }

    if (mBadgeRef.current) {
      mSwayAnimRef.current = mBadgeRef.current.animate(
        [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
        {
          duration: 3200,
          iterations: Infinity,
          direction: 'alternate',
          easing: 'ease-in-out',
        },
      );
    }
  }, []);

  const handleBadgeHover = useCallback(() => {
    if (
      reducedMotionRef.current ||
      modeRef.current !== 'hero' ||
      busyRef.current ||
      !badgeRef.current
    ) {
      return;
    }
    badgeRef.current.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-6deg)' },
        { transform: 'rotate(4deg)' },
        { transform: 'rotate(-2deg)' },
        { transform: 'rotate(0deg)' },
      ],
      {
        duration: 1400,
        easing: 'ease-out',
        composite: 'add',
      },
    );
  }, []);

  const hideAllSlides = useCallback(() => {
    slideRefs.current.forEach((s) => {
      if (!s) return;
      s.getAnimations().forEach((a) => a.cancel());
      s.style.opacity = '0';
    });
  }, []);

  const caseIn = useCallback(
    (idx: number, first: boolean) => {
      const ticket = ticketRef.current;
      const descEls = (
        [
          descKeyRef.current,
          descTextRef.current,
          descNumRef.current,
        ] as (HTMLElement | null)[]
      ).filter((el): el is HTMLElement => Boolean(el));

      if (reducedMotionRef.current) {
        if (ticket) {
          ticket.getAnimations().forEach((a) => a.cancel());
          ticket.style.opacity = '1';
          ticket.style.transform = 'none';
        }
        descEls.forEach((el) => {
          el.getAnimations().forEach((a) => a.cancel());
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
        return;
      }

      if (ticket) {
        ticket.getAnimations().forEach((a) => a.cancel());
        ticket.animate(
          [
            {
              opacity: 0,
              transform: 'translateY(-60px) rotate(-6deg)',
              offset: 0,
            },
            {
              opacity: 1,
              transform: 'translateY(6px) rotate(1.2deg)',
              offset: 0.7,
            },
            { opacity: 1, transform: 'none', offset: 1 },
          ],
          {
            duration: 800,
            delay: first ? 150 : 0,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );
      }

      const baseDelay = first ? 250 : 80;
      descEls.forEach((el, k) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 600,
            delay: baseDelay + k * 70,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );
      });
      void idx;
    },
    [],
  );

  const caseOut = useCallback(() => {
    const ticket = ticketRef.current;
    const descEls = (
      [
        descKeyRef.current,
        descTextRef.current,
        descNumRef.current,
      ] as (HTMLElement | null)[]
    ).filter((el): el is HTMLElement => Boolean(el));

    if (reducedMotionRef.current) {
      if (ticket) {
        ticket.getAnimations().forEach((a) => a.cancel());
        ticket.style.opacity = '0';
      }
      descEls.forEach((el) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.style.opacity = '0';
      });
      return;
    }

    if (ticket) {
      ticket.getAnimations().forEach((a) => a.cancel());
      ticket.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' },
        ],
        {
          duration: 380,
          easing: 'cubic-bezier(.5,0,.75,0)',
          fill: 'forwards',
        },
      );
    }

    descEls.forEach((el, k) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-10px)' },
        ],
        {
          duration: 300,
          delay: k * 40,
          easing: 'cubic-bezier(.5,0,.75,0)',
          fill: 'forwards',
        },
      );
    });
  }, []);

  const arriveCase = useCallback(() => {
    modeRef.current = 'case';
    setMode('case');
    document.body.classList.add('is-case');

    if (plateRef.current) plateRef.current.style.visibility = 'hidden';

    if (casePlateRef.current) {
      casePlateRef.current.getAnimations().forEach((a) => a.cancel());
      casePlateRef.current.style.opacity = '1';
      casePlateRef.current.style.transform = 'scale(1)';
    }

    if (screenRef.current) {
      screenRef.current.getAnimations().forEach((a) => a.cancel());
      screenRef.current.style.opacity = '1';
    }

    if (!reducedMotionRef.current && flashRef.current) {
      flashRef.current.getAnimations().forEach((a) => a.cancel());
      flashRef.current.animate(
        [{ opacity: 0 }, { opacity: 0.55, offset: 0.25 }, { opacity: 0 }],
        {
          duration: 600,
          easing: 'ease-out',
          fill: 'both',
        },
      );
    }

    const s0 = slideRefs.current[0];
    if (s0) {
      s0.getAnimations().forEach((a) => a.cancel());
      if (reducedMotionRef.current) {
        s0.style.opacity = '1';
        s0.style.transform = 'scale(1)';
      } else {
        s0.animate(
          [
            { opacity: 0, transform: 'scale(1.06)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          {
            duration: 700,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );
      }
    }

    caseIn(0, true);

    window.setTimeout(() => {
      busyRef.current = false;
      document.body.classList.remove('busy');
      frameRef.current?.classList.remove('glide');
    }, d(700));
  }, [caseIn, d]);

  const toCase = useCallback(() => {
    if (busyRef.current || modeRef.current === 'case') return;
    busyRef.current = true;
    document.body.classList.add('busy');

    caseIdxRef.current = 0;
    setCaseIndex(0);

    hideAllSlides();

    swayAnimRef.current?.cancel();
    mSwayAnimRef.current?.cancel();

    const heroOutDur = d(380);
    const outEase = 'cubic-bezier(.5,0,.75,0)';

    if (reducedMotionRef.current) {
      [scriptRef.current, badgeRef.current].forEach((el) => {
        if (!el) return;
        el.getAnimations().forEach((a) => a.cancel());
        el.style.opacity = '0';
      });
    } else {
      scriptRef.current?.getAnimations().forEach((a) => a.cancel());
      scriptRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: heroOutDur,
        easing: outEase,
        fill: 'forwards',
      });

      badgeRef.current?.getAnimations().forEach((a) => a.cancel());
      badgeRef.current?.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
        ],
        { duration: heroOutDur, easing: outEase, fill: 'forwards' },
      );

      mWmRef.current?.getAnimations().forEach((a) => a.cancel());
      mWmRef.current?.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-40px)' },
        ],
        { duration: heroOutDur, easing: outEase, fill: 'forwards' },
      );

      mScriptRef.current?.getAnimations().forEach((a) => a.cancel());
      mScriptRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: heroOutDur,
        easing: outEase,
        fill: 'forwards',
      });

      mBadgeRef.current?.getAnimations().forEach((a) => a.cancel());
      mBadgeRef.current?.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
        ],
        { duration: heroOutDur, easing: outEase, fill: 'forwards' },
      );
    }

    window.setTimeout(() => {
      const casePlate = casePlateRef.current;
      const frame = frameRef.current;
      const plate = plateRef.current;

      if (reducedMotionRef.current) {
        place('case');
        if (plate) plate.style.visibility = 'hidden';
        if (casePlate) {
          casePlate.getAnimations().forEach((a) => a.cancel());
          casePlate.style.opacity = '1';
        }
        arriveCase();
        return;
      }

      if (frame) {
        frame.style.setProperty('--glide', '1.05s');
        frame.classList.add('glide');
      }
      place('case');

      if (plate) {
        plate.getAnimations().forEach((a) => a.cancel());
        plate.animate(
          [
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(1.65)' },
          ],
          {
            duration: 900,
            easing: 'cubic-bezier(.65,0,.35,1)',
            fill: 'forwards',
          },
        );
      }

      if (casePlate) {
        casePlate.getAnimations().forEach((a) => a.cancel());
        casePlate.animate(
          [
            { opacity: 0, transform: 'scale(0.92)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          {
            duration: 900,
            delay: 120,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );
      }

      window.setTimeout(() => {
        if (plate) {
          plate.getAnimations().forEach((a) => a.cancel());
          plate.style.opacity = '0';
          plate.style.visibility = 'hidden';
        }
        arriveCase();
      }, 950);
    }, d(280));
  }, [arriveCase, d, hideAllSlides, place]);

  const toHero = useCallback(() => {
    if (busyRef.current || modeRef.current === 'hero') return;
    busyRef.current = true;
    document.body.classList.add('busy');

    caseOut();
    hideAllSlides();

    if (screenRef.current) {
      screenRef.current.getAnimations().forEach((a) => a.cancel());
      if (reducedMotionRef.current) {
        screenRef.current.style.opacity = '0';
      } else {
        screenRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 300,
          easing: 'ease-out',
          fill: 'forwards',
        });
      }
    }

    document.body.classList.remove('is-case');
    modeRef.current = 'hero';
    setMode('hero');

    const frame = frameRef.current;
    if (frame) {
      frame.style.setProperty('--glide', '.9s');
      if (!reducedMotionRef.current) {
        frame.classList.add('glide');
      }
    }
    place('hero');

    const plate = plateRef.current;
    const casePlate = casePlateRef.current;

    if (plate) {
      plate.style.visibility = 'visible';
      plate.getAnimations().forEach((a) => a.cancel());
      if (reducedMotionRef.current) {
        plate.style.opacity = '1';
        plate.style.transform = 'scale(1)';
      } else {
        plate.animate(
          [
            { opacity: 0, transform: 'scale(1.22)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          {
            duration: 900,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );
      }
    }

    if (casePlate) {
      casePlate.getAnimations().forEach((a) => a.cancel());
      if (reducedMotionRef.current) {
        casePlate.style.opacity = '0';
      } else {
        casePlate.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 750,
          easing: 'cubic-bezier(.65,0,.35,1)',
          fill: 'forwards',
        });
      }
    }

    window.setTimeout(() => {
      if (reducedMotionRef.current) {
        [
          scriptRef.current,
          badgeRef.current,
          mWmRef.current,
          mScriptRef.current,
          mBadgeRef.current,
        ].forEach((el) => {
          if (!el) return;
          el.getAnimations().forEach((a) => a.cancel());
          el.style.opacity = '1';
          el.style.transform = 'none';
          el.style.clipPath = 'none';
        });
      } else {
        scriptRef.current?.getAnimations().forEach((a) => a.cancel());
        scriptRef.current?.animate(
          [
            { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
            { opacity: 1, clipPath: 'inset(0)' },
          ],
          {
            duration: 700,
            delay: 250,
            easing: 'cubic-bezier(.5,0,.3,1)',
            fill: 'forwards',
          },
        );

        badgeRef.current?.getAnimations().forEach((a) => a.cancel());
        const bAnim = badgeRef.current?.animate(
          [
            {
              opacity: 0,
              transform: 'translateY(-110%) rotate(6deg)',
              offset: 0,
            },
            {
              opacity: 1,
              transform: 'translateY(0) rotate(-2deg)',
              offset: 0.7,
            },
            { opacity: 1, transform: 'rotate(0deg)', offset: 1 },
          ],
          {
            duration: 1100,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );

        mWmRef.current?.getAnimations().forEach((a) => a.cancel());
        mWmRef.current?.animate(
          [
            { opacity: 0, transform: 'translateY(40px)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 700,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );

        mScriptRef.current?.getAnimations().forEach((a) => a.cancel());
        mScriptRef.current?.animate(
          [
            { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
            { opacity: 1, clipPath: 'inset(0)' },
          ],
          {
            duration: 700,
            delay: 250,
            easing: 'cubic-bezier(.5,0,.3,1)',
            fill: 'forwards',
          },
        );

        mBadgeRef.current?.getAnimations().forEach((a) => a.cancel());
        mBadgeRef.current?.animate(
          [
            {
              opacity: 0,
              transform: 'translateY(-110%) rotate(6deg)',
              offset: 0,
            },
            {
              opacity: 1,
              transform: 'translateY(0) rotate(-2deg)',
              offset: 0.7,
            },
            { opacity: 1, transform: 'rotate(0deg)', offset: 1 },
          ],
          {
            duration: 1100,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          },
        );

        bAnim?.finished.then(startSway).catch(() => {});
      }
    }, d(250));

    window.setTimeout(() => {
      busyRef.current = false;
      document.body.classList.remove('busy');
      frameRef.current?.classList.remove('glide');
    }, d(1000));
  }, [caseOut, d, hideAllSlides, place, startSway]);

  const swapTo = useCallback(
    (nextRaw: number) => {
      if (busyRef.current || modeRef.current !== 'case') return;
      const target = wrapCaseIndex(nextRaw);
      const oldIdx = caseIdxRef.current;
      if (target === oldIdx) return;

      busyRef.current = true;
      document.body.classList.add('busy');

      caseOut();

      const oldSlide = slideRefs.current[oldIdx];
      if (oldSlide) {
        oldSlide.getAnimations().forEach((a) => a.cancel());
        if (reducedMotionRef.current) {
          oldSlide.style.opacity = '0';
        } else {
          oldSlide.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 350,
            easing: 'ease-out',
            fill: 'forwards',
          });
        }
      }

      window.setTimeout(() => {
        caseIdxRef.current = target;
        setCaseIndex(target);

        requestAnimationFrame(() => {
          if (window.innerWidth <= 820) {
            place('case');
          }
        });

        if (!reducedMotionRef.current && flashRef.current) {
          flashRef.current.getAnimations().forEach((a) => a.cancel());
          flashRef.current.animate(
            [{ opacity: 0 }, { opacity: 0.35, offset: 0.3 }, { opacity: 0 }],
            {
              duration: 420,
              easing: 'ease-out',
              fill: 'both',
            },
          );
        }

        const newSlide = slideRefs.current[target];
        if (newSlide) {
          newSlide.getAnimations().forEach((a) => a.cancel());
          if (reducedMotionRef.current) {
            newSlide.style.opacity = '1';
            newSlide.style.transform = 'scale(1)';
          } else {
            newSlide.animate(
              [
                { opacity: 0, transform: 'scale(1.04)' },
                { opacity: 1, transform: 'scale(1)' },
              ],
              {
                duration: 500,
                easing: 'cubic-bezier(.2,.8,.2,1)',
                fill: 'forwards',
              },
            );
          }
        }

        caseIn(target, false);

        window.setTimeout(() => {
          busyRef.current = false;
          document.body.classList.remove('busy');
        }, d(520));
      }, d(350));
    },
    [caseIn, caseOut, d, place],
  );

  const handleNext = useCallback(() => {
    if (modeRef.current === 'hero') {
      toCase();
    } else {
      swapTo(caseIdxRef.current + 1);
    }
  }, [swapTo, toCase]);

  const handlePrev = useCallback(() => {
    if (modeRef.current !== 'case') return;
    if (caseIdxRef.current === 0) {
      toHero();
    } else {
      swapTo(caseIdxRef.current - 1);
    }
  }, [swapTo, toHero]);

  // Initial pose, entrance animation, blob fetch, and resize listener
  useEffect(() => {
    document.documentElement.classList.add('js');
    reducedMotionRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    place('hero');

    const runEntrance = () => {
      if (enteredRef.current) return;
      enteredRef.current = true;
      document.documentElement.dataset.in = '1';

      const preEls = [
        ...tagRefs.current.filter((el): el is HTMLElement => Boolean(el)),
        scriptRef.current,
        badgeRef.current,
        mWmRef.current,
        mScriptRef.current,
        hintRef.current,
      ].filter((el): el is HTMLElement | SVGSVGElement => Boolean(el));

      preEls.forEach((el) => el.classList.remove('pre'));

      if (reducedMotionRef.current) {
        return;
      }

      const easeDefault = 'cubic-bezier(.2,.8,.2,1)';

      tagRefs.current.forEach((el, i) => {
        if (!el) return;
        el.animate(
          [
            { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 700,
            delay: 120 + i * 80,
            easing: 'cubic-bezier(.3,1.5,.5,1)',
            fill: 'both',
          },
        );
      });

      mWmRef.current?.animate(
        [
          {
            opacity: 0,
            transform: 'translateY(60px)',
            clipPath: 'inset(100% 0 0 0)',
          },
          {
            opacity: 1,
            transform: 'none',
            clipPath: 'inset(0)',
          },
        ],
        {
          duration: 1100,
          delay: 260,
          easing: easeDefault,
          fill: 'both',
        },
      );

      [scriptRef.current, mScriptRef.current].forEach((el) => {
        el?.animate(
          [
            { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
            { opacity: 1, clipPath: 'inset(0)' },
          ],
          {
            duration: 900,
            delay: 1050,
            easing: 'cubic-bezier(.5,0,.3,1)',
            fill: 'both',
          },
        );
      });

      const badgeFrames: Keyframe[] = [
        { opacity: 0, transform: 'translateY(-120%) rotate(8deg)', offset: 0 },
        { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
        { opacity: 1, transform: 'translateY(0) rotate(1.6deg)', offset: 0.8 },
        { opacity: 1, transform: 'rotate(0deg)', offset: 1 },
      ];

      const badgeAnim = badgeRef.current?.animate(badgeFrames, {
        duration: 1500,
        delay: 700,
        easing: easeDefault,
        fill: 'both',
      });
      mBadgeRef.current?.animate(badgeFrames, {
        duration: 1500,
        delay: 700,
        easing: easeDefault,
        fill: 'both',
      });

      badgeAnim?.finished.then(startSway).catch(() => {});

      hintRef.current?.animate([{ opacity: 0 }, { opacity: 0.85 }], {
        duration: 600,
        delay: 1800,
        easing: easeDefault,
        fill: 'both',
      });
    };

    const plateLoaded = new Promise<void>((resolve) => {
      const img = plateRef.current;
      if (!img || img.complete) {
        resolve();
        return;
      }
      const done = () => resolve();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const timeoutCap = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2500);
    });

    Promise.race([Promise.all([fontsReady, plateLoaded]), timeoutCap]).then(
      () => {
        requestAnimationFrame(runEntrance);
      },
    );

    const failsafeTimer = window.setTimeout(() => {
      requestAnimationFrame(runEntrance);
    }, 4000);

    const onResize = () => {
      frameRef.current?.classList.remove('glide');
      place(modeRef.current);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(failsafeTimer);
      window.removeEventListener('resize', onResize);
      swayAnimRef.current?.cancel();
      mSwayAnimRef.current?.cancel();
    };
  }, [place, startSway]);

  // Global wheel, touch, and keyboard input capture
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 18 || wheelLockRef.current || busyRef.current) {
        return;
      }
      wheelLockRef.current = true;
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 900);

      if (e.deltaY > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const onTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || e.changedTouches.length !== 1) return;

      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;

      if (modeRef.current === 'hero') {
        if (dy <= -40 && Math.abs(dy) >= Math.abs(dx)) {
          toCase();
        }
        return;
      }

      if (Math.abs(dy) >= Math.abs(dx)) {
        if (dy <= -40) handleNext();
        else if (dy >= 40) handlePrev();
      } else {
        if (dx <= -40) handleNext();
        else if (dx >= 40) handlePrev();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawer(null);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowRight' && modeRef.current === 'case') {
        e.preventDefault();
        handleNext();
      } else if (
        (e.key === 'ArrowUp' ||
          e.key === 'PageUp' ||
          e.key === 'ArrowLeft') &&
        modeRef.current === 'case'
      ) {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleNext, handlePrev, toCase]);

  const handleCopyEmail = useCallback(() => {
    const email = 'benkkporever@gmail.com';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, []);

  const activeCase = CASES[caseIndex];

  return (
    <main
      className="stage"
      ref={stageRef}
      data-mode={mode}
      data-case={caseIndex}
    >
      <div className="frame d-fade" ref={frameRef}>
        <img
          ref={plateRef}
          className="plate"
          src={ASSETS.plate}
          alt="c1benk standing in purple studio with C1BENK wordmark behind him, holding a phone and an open silver laptop"
          referrerPolicy="no-referrer"
        />

        <BadgeCard
          badgeRef={badgeRef}
          hitRef={hitRef}
          onHitEnter={handleBadgeHover}
        />

        <div ref={scriptRef} className="script pre" aria-hidden="true">
          {PROFILE.scriptLabel}
        </div>

        <div className="caseplate-wrap" ref={casePlateRef} aria-hidden="true">
          <div className="caseplate-x">
            <img
              className="caseplate"
              src={ASSETS.casePlate}
              alt=""
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="screen" ref={screenRef}>
          {CASES.map((item, i) => (
            <img
              key={item.image}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              src={item.image}
              alt={`${item.title} preview`}
              draggable={false}
            />
          ))}
          <div className="flash" ref={flashRef} />
        </div>

        <button
          type="button"
          className="screen-hit"
          aria-label="Next portfolio case"
          onClick={handleNext}
        />
      </div>

      <div className="ui">
        <button
          ref={(el) => {
            tagRefs.current[0] = el;
          }}
          type="button"
          className="tag t2 pre"
          onClick={toCase}
        >
          portfolio
        </button>

        <a
          ref={(el) => {
            tagRefs.current[1] = el;
          }}
          href="#contacts"
          className="tag t3 pre"
          aria-expanded={drawer === 'contacts'}
          onClick={(e) => {
            e.preventDefault();
            setDrawer((cur) => (cur === 'contacts' ? null : 'contacts'));
          }}
        >
          contacts
        </a>

        <a
          ref={(el) => {
            tagRefs.current[2] = el;
          }}
          href="#discuss"
          className="tag t4 pre"
          aria-expanded={drawer === 'discuss'}
          onClick={(e) => {
            e.preventDefault();
            setDrawer((cur) => (cur === 'discuss' ? null : 'discuss'));
          }}
        >
          discuss a project
        </a>

        <button
          type="button"
          className="logo"
          onClick={toHero}
        >
          {PROFILE.nickname}
        </button>

        {drawer && (
          <div
            className="contact-sheet"
            role="dialog"
            aria-label={
              drawer === 'contacts'
                ? 'Contact c1benk'
                : 'Discuss a project with c1benk'
            }
          >
            <div className="hole tl" />
            <div className="hole tr" />
            <div className="hole bl" />
            <div className="hole br" />
            <button
              type="button"
              className="contact-close"
              aria-label="Close panel"
              onClick={() => setDrawer(null)}
            >
              <X size={16} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <h3>
              {drawer === 'contacts' ? 'C1BENK' : 'BUILD WITH C1BENK'}
            </h3>
            <p className="contact-sub">
              {drawer === 'contacts'
                ? 'AI Engineer & Software Engineer'
                : 'Available for AI engineering, full-stack apps, and product engineering.'}
            </p>
            <div className="contact-rows">
              <div>
                <span>NAME</span>
                <b>c1benk</b>
              </div>
              <div>
                <span>ROLE</span>
                <b>AI Engineer / Software Engineer</b>
              </div>
              <div>
                <span>STACK</span>
                <b>TypeScript · React · Next.js · Node</b>
              </div>
              <div>
                <span>EMAIL</span>
                <b>benkkporever@gmail.com</b>
              </div>
            </div>
            <div className="contact-actions">
              <button
                type="button"
                className="contact-copy"
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <>
                    <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                    <span>copied benkkporever@gmail.com</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} strokeWidth={2.2} aria-hidden="true" />
                    <span>copy email</span>
                  </>
                )}
              </button>
              <a className="contact-mail" href="mailto:benkkporever@gmail.com">
                send email
              </a>
            </div>
          </div>
        )}

        <div className="m-only">
          <svg
            ref={mWmRef}
            className="m-wm pre"
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mWmGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="0.5" stopColor="#f1f5f3" stopOpacity="0.9" />
                <stop offset="1" stopColor="#d7e6de" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <text
              x="10"
              y="210"
              textLength="1420"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#mWmGrad)"
            >
              {PROFILE.nickname}
            </text>
          </svg>

          <div ref={mScriptRef} className="m-script pre" aria-hidden="true">
            {PROFILE.scriptLabel}
          </div>

          <div className="m-badge" ref={mBadgeWrapRef}>
            <BadgeCard badgeRef={mBadgeRef} isMobileClone />
          </div>
        </div>

        <div className="ticket" ref={ticketRef}>
          <div className="hole tl" />
          <div className="hole tr" />
          <div className="hole bl" />
          <div className="hole br" />
          <h2 className={activeCase.title.length > 16 ? 'is-long' : undefined}>
            {activeCase.title}
          </h2>
          <div className="rows">
            {activeCase.rows.map((row) => (
              <div key={row}>{row}</div>
            ))}
          </div>
        </div>

        <div className="desc" ref={descRef}>
          <div className="k" ref={descKeyRef}>
            {activeCase.key}
          </div>
          <p ref={descTextRef}>{activeCase.text}</p>
          <div className="num" ref={descNumRef}>
            {formatCaseCounter(caseIndex)}
          </div>
        </div>

        <button
          type="button"
          className={`nav-case prev${caseIndex === 0 ? ' dim' : ''}`}
          aria-label="previous case"
          onClick={handlePrev}
        >
          <span className="c">
            <ArrowLeft strokeWidth={2} aria-hidden="true" />
          </span>
          <span>
            previous <br />
            case
          </span>
        </button>

        <button
          type="button"
          className="nav-case next"
          aria-label="next case"
          onClick={handleNext}
        >
          <span className="c">
            <ArrowRight strokeWidth={2} aria-hidden="true" />
          </span>
          <span>
            next <br />
            case
          </span>
        </button>

        <div className="hint" ref={hintRef}>
          <div className="line" aria-hidden="true" />
          <span>scroll into the work</span>
        </div>
      </div>
    </main>
  );
}
