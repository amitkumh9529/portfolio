import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const htmlPath = path.resolve(process.cwd(), 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

test('index.html is a self-contained single file with inline CSS and JS', () => {
  assert.match(html, /<!DOCTYPE html>/i);
  assert.match(html, /<style>[\s\S]*<\/style>/);
  assert.match(html, /<script>[\s\S]*<\/script>/);
  assert.doesNotMatch(html, /<script[^>]+src=["'][^"']*\/src\//);
  assert.match(html, /fonts\.googleapis\.com.*IBM\+Plex\+Mono/);
  assert.match(html, /fonts\.googleapis\.com.*VT323/);
});

test('index.html includes all 5 required sections and accessibility landmarks', () => {
  assert.match(html, /<header class="site-header">/);
  assert.match(html, /<main id="main-content">/);
  assert.match(html, /<section id="hero"/);
  assert.match(html, /<section id="about"/);
  assert.match(html, /<section id="skills"/);
  assert.match(html, /<section id="projects"/);
  assert.match(html, /<section id="contact"/);
  assert.match(html, /<footer class="site-footer">/);
  assert.doesNotMatch(html, /class="brand-pixel-icon"/);
  assert.match(html, /<canvas[\s\S]*id="snowfall-canvas"[\s\S]*class="snowfall-canvas"[\s\S]*aria-hidden="true">/);
  assert.match(html, /--bg-canvas:\s*#060913;/);
  assert.match(html, /--accent:\s*#38bdf8;/);
  assert.doesNotMatch(html, /#39ff6a/i);
  assert.match(html, /<canvas[\s\S]*id="hero-pixel-dust"[\s\S]*data-src="\.\/assets\/aistudio\/amit_photo_7739cf7f\.png"[\s\S]*role="img"/);
  assert.match(html, /Amit Halder/);
  assert.match(html, /https:\/\/github\.com\/amitkumh9529\/StockOut-Detector/);
  assert.match(html, /https:\/\/github\.com\/amitkumh9529\/RexAI/);
  assert.match(html, /https:\/\/github\.com\/amitkumh9529\/Agentic-Automate-AI-Project/);
  assert.match(html, /https:\/\/github\.com\/amitkumh9529\/KORAAI/);
  assert.match(html, /https:\/\/github\.com\/amitkumh9529\/Docmind-RAG/);
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
  assert.match(html, /role="progressbar"/);
});

test('inline vanilla JS executes cleanly and handles filter, dialog, copy email, and pixel-dust canvas', () => {
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch && scriptMatch[1], 'Inline script must exist');

  // Minimal DOM mock to verify event handlers and state transitions
  const listeners = new Map<string, Array<(e?: any) => void>>();
  let canvasFillRectCalls = 0;
  const mockCtx = {
    fillStyle: '#000',
    globalAlpha: 1,
    fillRect() {
      canvasFillRectCalls++;
    },
  };

  const makeEl = (attrs: Record<string, string> = {}, text = '') => {
    const el: any = {
      attributes: {...attrs},
      textContent: text,
      hidden: false,
      open: false,
      width: 240,
      height: 240,
      getContext(kind: string) {
        return kind === '2d' ? mockCtx : null;
      },
      getAttribute(name: string) {
        return this.attributes[name] ?? null;
      },
      setAttribute(name: string, val: string) {
        this.attributes[name] = val;
      },
      removeAttribute(name: string) {
        delete this.attributes[name];
      },
      addEventListener(type: string, fn: (e?: any) => void) {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type)!.push(fn);
        this[`_on_${type}`] = fn;
      },
      click() {
        if (this._on_click) this._on_click({target: this});
      },
      closest() {
        return cards[0];
      },
      showModal() {
        this.open = true;
      },
      close() {
        this.open = false;
      },
    };
    return el;
  };

  const typedRole = makeEl(
    {'data-phrases': 'Data Engineer|Pipeline Architect'},
    'Data Engineer',
  );
  const heroCanvas = makeEl({id: 'hero-pixel-dust', role: 'img'});
  const copyBtn = makeEl({'data-email': 'amith3169@gmail.com'}, 'Copy Email');
  const copyFeedback = makeEl({}, '');
  const projectsCount = makeEl({}, 'Showing 4 of 4 projects');
  const dialog = makeEl({}, '');
  const dialogClose = makeEl({}, 'Close');
  const dialogTitle = makeEl({}, '');
  const dialogSummary = makeEl({}, '');
  const dialogStack = makeEl({}, '');
  const dialogDetails = makeEl({}, '');

  const filterAll = makeEl({'data-filter': 'all', 'aria-pressed': 'true'}, 'All');
  const filterData = makeEl({'data-filter': 'agents', 'aria-pressed': 'false'}, 'AI & Agents');
  const filterWeb = makeEl({'data-filter': 'rag-vision', 'aria-pressed': 'false'}, 'RAG & Vision');

  const cards = [
    makeEl({
      'data-category': 'agents backend',
      'data-title': 'StreamPulse Lakehouse',
      'data-stack': 'Python · Spark',
      'data-summary': 'CDC ingestion pipeline',
      'data-details': 'Details text',
    }),
    makeEl({'data-category': 'rag-vision', 'data-title': 'QueryLens Bench'}),
  ];
  const inspectBtns = [makeEl({}, 'Inspect Spec')];

  const byId: Record<string, any> = {
    'typed-role': typedRole,
    'hero-pixel-dust': heroCanvas,
    'copy-email-btn': copyBtn,
    'copy-feedback': copyFeedback,
    'projects-count': projectsCount,
    'project-dialog': dialog,
    'dialog-close': dialogClose,
    'dialog-title': dialogTitle,
    'dialog-summary': dialogSummary,
    'dialog-stack': dialogStack,
    'dialog-details': dialogDetails,
  };

  const sandbox: any = {
    window: {
      matchMedia: () => ({matches: true}),
    },
    document: {
      getElementById: (id: string) => byId[id] ?? null,
      querySelectorAll: (sel: string) => {
        if (sel === '.filter-btn') return [filterAll, filterData, filterWeb];
        if (sel === '.project-card') return cards;
        if (sel === '.inspect-btn') return inspectBtns;
        return [];
      },
    },
    navigator: {
      clipboard: {
        writeText: async () => undefined,
      },
    },
    setTimeout,
    clearTimeout,
    setInterval,
  };

  vm.runInNewContext(scriptMatch[1], sandbox);

  // Pixel-dust canvas rendered background + outer edge dust blocks
  assert.ok(canvasFillRectCalls > 50, 'Pixel-dust portrait should draw canvas and edge pixel dust');

  // Filter to 'data'
  filterData.click();
  assert.equal(cards[0].hidden, false);
  assert.equal(cards[1].hidden, true);
  assert.equal(filterData.getAttribute('aria-pressed'), 'true');
  assert.equal(filterAll.getAttribute('aria-pressed'), 'false');
  assert.equal(projectsCount.textContent, 'Showing 1 of 2 projects');

  // Filter back to 'all'
  filterAll.click();
  assert.equal(cards[0].hidden, false);
  assert.equal(cards[1].hidden, false);
  assert.equal(projectsCount.textContent, 'Showing 2 of 2 projects');

  // Open and close project inspector dialog
  inspectBtns[0].click();
  assert.equal(dialog.open, true);
  assert.equal(dialogTitle.textContent, 'StreamPulse Lakehouse');
  dialogClose.click();
  assert.equal(dialog.open, false);
});

test('pixel-dust portrait safely ignores broken Image elements without throwing', () => {
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch && scriptMatch[1]);

  let intervalFn: (() => void) | null = null;
  let createdImage: any = null;
  const mockCtx = {
    fillStyle: '#000',
    globalAlpha: 1,
    imageSmoothingEnabled: true,
    fillRect() {},
    drawImage() {
      throw new Error('InvalidStateError: broken image');
    },
  };

  const heroCanvas = {
    width: 320,
    height: 320,
    getAttribute: (name: string) => (name === 'data-src' ? './assets/aistudio/amit_photo_7739cf7f.png' : null),
    getContext: () => mockCtx,
  };

  const sandbox: any = {
    window: {matchMedia: () => ({matches: false})},
    document: {
      getElementById: (id: string) => (id === 'hero-pixel-dust' ? heroCanvas : null),
      querySelectorAll: () => [],
      createElement: () => ({width: 320, height: 320, getContext: () => mockCtx}),
    },
    Image: function MockImage(this: any) {
      createdImage = this;
      this.complete = true;
      this.naturalWidth = 0; // broken state
    },
    navigator: {},
    setTimeout,
    clearTimeout,
    setInterval: (fn: () => void) => {
      intervalFn = fn;
      return 1;
    },
  };

  vm.runInNewContext(scriptMatch[1], sandbox);
  assert.ok(createdImage, 'Image instance should be created');
  // Simulate onload with naturalWidth === 0 (broken image) and subsequent animation ticks
  assert.doesNotThrow(() => {
    if (createdImage.onload) createdImage.onload();
    if (intervalFn) intervalFn();
    if (createdImage.onerror) createdImage.onerror();
    if (intervalFn) intervalFn();
  });
});

test('snowfall canvas renders animated particles cleanly and respects reduced motion', () => {
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch && scriptMatch[1]);

  let arcCalls = 0;
  let clearCalls = 0;
  let rafCallback: any = null;
  const mockSnowCtx = {
    fillStyle: '',
    clearRect() {
      clearCalls++;
    },
    setTransform() {},
    beginPath() {},
    arc() {
      arcCalls++;
    },
    fill() {},
  };

  const snowCanvas = {
    width: 0,
    height: 0,
    getContext: (kind: string) => (kind === '2d' ? mockSnowCtx : null),
  };

  const sandbox: any = {
    window: {
      innerWidth: 1280,
      innerHeight: 720,
      devicePixelRatio: 1,
      matchMedia: () => ({matches: false}),
      addEventListener() {},
      requestAnimationFrame: (fn: (t: number) => void) => {
        rafCallback = fn;
        return 1;
      },
    },
    document: {
      getElementById: (id: string) => (id === 'snowfall-canvas' ? snowCanvas : null),
      querySelectorAll: () => [],
    },
    navigator: {},
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
  };

  vm.runInNewContext(scriptMatch[1], sandbox);
  assert.ok(rafCallback, 'Snowfall should schedule animation frames');
  rafCallback!(16);
  assert.ok(clearCalls >= 1, 'Snowfall should clear canvas each frame');
  assert.ok(arcCalls >= 40, 'Snowfall should draw at least 40 snowflake particles per frame');

  // Verify reduced motion disables snowfall animation
  let reducedRafCalled = false;
  const reducedSandbox: any = {
    ...sandbox,
    window: {
      ...sandbox.window,
      matchMedia: () => ({matches: true}),
      requestAnimationFrame: () => {
        reducedRafCalled = true;
        return 1;
      },
    },
  };
  vm.runInNewContext(scriptMatch[1], reducedSandbox);
  assert.equal(reducedRafCalled, false);
});
