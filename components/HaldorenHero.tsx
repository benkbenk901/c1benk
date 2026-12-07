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
          onClick={() => {}}
        />
      </div>

      <div className="ui">
        <button
          ref={(el) => { tagRefs.current[0] = el; }}
          type="button"
          className="tag t2 pre"
        >
          portfolio
        </button>

        <a
          ref={(el) => { tagRefs.current[1] = el; }}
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
          ref={(el) => { tagRefs.current[2] = el; }}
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

        <button type="button" className="logo">
          {PROFILE.nickname}
        </button>

        {drawer && (
          <div
            className="contact-sheet"
            role="dialog"
            aria-label={drawer === 'contacts' ? 'Contact c1benk' : 'Discuss a project with c1benk'}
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
            <h3>{drawer === 'contacts' ? 'C1BENK' : 'BUILD WITH C1BENK'}</h3>
            <p className="contact-sub">
              {drawer === 'contacts'
                ? 'Software Engineer'
                : 'Available for full-stack web apps, frontend systems, and product engineering.'}
            </p>
            <div className="contact-rows">
              <div>
                <span>NAME</span>
                <b>c1benk</b>
              </div>
              <div>
                <span>ROLE</span>
                <b>Software Engineer</b>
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
                class="contact-copy"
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
            <text x="10" y="210" textLength="1420" lengthAdjust="spacingAndGlyphs" fill="url(#mWmGrad)">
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
          <h2 className={activeCase.title.length > 16 ? 'is-long' : undefined}>{activeCase.title}</h2>
          <div className="rows">
            {activeCase.rows.map((row) => <div key={row}>{row}</div>)}
          </div>
        </div>

        <div className="desc" ref={descRef}>
          <div className="k" ref={descKeyRef}>{activeCase.key}</div>
          <p ref={descTextRef}>{activeCase.text}</p>
          <div className="num" ref={descNumRef}>{formatCaseCounter(caseIndex)}</div>
        </div>

        <div className="hint" ref={hintRef}>
          <div className="line" aria-hidden="true" />
          <span>scroll into the work</span>
        </div>
      </div>
    </main>
  );
}
