import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASSETS,
  CASES,
  PROFILE,
  computeHeroFit,
  computePose,
  computeTransPlaybackRate,
  formatCaseCounter,
  wrapCaseIndex,
} from './haldoren-scene';

test('assets and profile/case copy match c1benk', () => {
  assert.equal(PROFILE.fullName, 'C1BENK');
  assert.equal(PROFILE.nickname, 'C1BENK');
  assert.equal(PROFILE.cardRole, 'SOFTWARE DEVELOPMENT');
  assert.equal(CASES.length, 7);
  assert.equal(CASES[0].title, 'EVERYTHING WILL BE OKAY');
  assert.deepEqual(CASES[0].rows, ['GODOT', 'GDSCRIPT']);
  assert.equal(CASES[0].image, '/assets/project-game-nisa.png');
  assert.equal(CASES[1].title, 'BUIH BIRU');
  assert.equal(CASES[1].image, '/assets/project-buih-biru.png');
  assert.equal(CASES[2].title, 'JELAJAH JATIM');
  assert.equal(CASES[2].image, '/assets/project-jelajah-jatim.png');
  assert.equal(CASES[3].title, 'COZYPAWS');
  assert.equal(CASES[3].image, '/assets/project-cozypaws.png');
  assert.equal(CASES[4].title, 'WENTY');
  assert.equal(CASES[4].image, '/assets/project-wenty-2d.png');
  assert.equal(CASES[5].title, 'KASIR UMKM');
  assert.equal(CASES[5].image, '/assets/project-kasir-umkm.png');
  assert.equal(CASES[6].title, 'WHERE ARE YOU');
  assert.equal(CASES[6].image, '/assets/project-where-are-you.png');
  for (const item of CASES) {
    assert.equal(item.rows.length, 2);
  }
  assert.equal(ASSETS.plate, '/assets/hero-bg.jpeg');
  assert.equal(ASSETS.cut, '/assets/hero-bg.jpeg');
  assert.ok(ASSETS.casePlate.startsWith('https://images.higgs.ai/'));
});

test('desktop hero pose covers viewport and is top-anchored', () => {
  const p = computePose('hero', 1440, 900);
  assert.equal(p.isMobile, false);
  assert.equal(p.y, 0);
  assert.ok(Math.abs(p.s - 900 / 810) < 1e-6);
  assert.ok(Math.abs(p.x - (1440 - 1440 * p.s) / 2) < 1e-6);
});

test('desktop case pose fits laptop between nav and bottom', () => {
  const p = computePose('case', 1440, 900);
  const topEdge = p.y + 79 * p.s;
  const bottomEdge = p.y + 762 * p.s;
  const u = Math.min(1440 / 1440, 900 / 900);
  assert.ok(topEdge >= 66 * u - 1e-6);
  assert.ok(bottomEdge <= 900 - 28 * u + 1e-6);
});

test('desktop hero fit keeps wordmark and badge inside visible frame', () => {
  const p = computePose('hero', 1440, 900);
  const fit = computeHeroFit(p, 1440, 900);
  assert.ok(fit.wmLeft >= 0);
  assert.ok(fit.wmWidth <= 1440);
  assert.ok(fit.badgeLeft <= 986);
  assert.ok(fit.badgeTop <= -165);
  assert.ok(fit.scriptLeft > fit.wmLeft);
});

test('mobile hero and case poses place man/laptop cleanly', () => {
  const hero = computePose('hero', 390, 844);
  assert.equal(hero.isMobile, true);
  assert.ok(hero.s > 0 && hero.s <= 390 / 650 + 1e-6);

  const c = computePose('case', 390, 844, 150, 85);
  assert.equal(c.isMobile, true);
  assert.ok(c.s >= 0.2);
  assert.ok(Math.abs(c.x - (390 / 2 - 720 * c.s)) < 1e-6);
});

test('transition playback rate starts slow, peaks ~4.2x, and eases out >= 1.2x', () => {
  const start = computeTransPlaybackRate(0, 5.04);
  const mid = computeTransPlaybackRate(5.04 * 0.46, 5.04);
  const end = computeTransPlaybackRate(5.04, 5.04);
  assert.ok(Math.abs(start - 1.8) < 0.05);
  assert.ok(mid > 4.1 && mid <= 4.21);
  assert.ok(end >= 1.2 && end < 2.0);
});

test('case counter and wrapping behave deterministically', () => {
  assert.equal(formatCaseCounter(0), '01 / 04');
  assert.equal(formatCaseCounter(3), '04 / 04');
  assert.equal(wrapCaseIndex(4), 0);
  assert.equal(wrapCaseIndex(-1), 3);
});
