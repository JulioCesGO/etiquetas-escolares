(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const XLINK_NS = 'http://www.w3.org/1999/xlink';

  const STEPS = [
    { id: 'bg', label: 'Fundo' },
    { id: 'img1', label: 'Imagem 1' },
    { id: 'img2', label: 'Imagem 2' },
    { id: 'img3', label: 'Imagem 3' },
    { id: 'txt1', label: 'Texto 1' },
    { id: 'txt2', label: 'Nome (Texto 2)' },
    { id: 'preview', label: 'Pré-visualizar' },
  ];

  const state = {
    widthMm: 80,
    heightMm: 50,
    borderRadius: 3,
    includeBorder: true,
    borderColor: '#d946ef',
    showGrid: false,
    zoom: 1,
    currentStep: 0,
    selectedId: 'bg',
    bgSolidColor: '#ffffff',
    // Ordered from bottom (rendered first) to top (rendered last)
    layers: [
      {
        id: 'bg',
        name: 'Fundo',
        short: 'F',
        type: 'image',
        isBackground: true,
        visible: true,
        dataUrl: '',
        fileName: '',
        naturalW: 80,
        naturalH: 50,
        x: 0,
        y: 0,
        width: 80,
        height: 50,
        opacity: 1,
        lockAspect: true,
      },
      {
        id: 'img1',
        name: 'Imagem 1',
        short: 'I1',
        type: 'image',
        visible: true,
        dataUrl: '',
        fileName: '',
        naturalW: 28,
        naturalH: 28,
        x: 6,
        y: 11,
        width: 28,
        height: 28,
        opacity: 1,
        lockAspect: true,
      },
      {
        id: 'img2',
        name: 'Imagem 2',
        short: 'I2',
        type: 'image',
        visible: true,
        dataUrl: '',
        fileName: '',
        naturalW: 18,
        naturalH: 18,
        x: 58,
        y: 6,
        width: 16,
        height: 16,
        opacity: 1,
        lockAspect: true,
      },
      {
        id: 'img3',
        name: 'Imagem 3',
        short: 'I3',
        type: 'image',
        visible: true,
        dataUrl: '',
        fileName: '',
        naturalW: 16,
        naturalH: 16,
        x: 60,
        y: 30,
        width: 14,
        height: 14,
        opacity: 1,
        lockAspect: true,
      },
      {
        id: 'txt1',
        name: 'Texto 1',
        short: 'T1',
        type: 'text',
        visible: true,
        text: 'Nome do Aluno',
        fontFamily: 'Arial, sans-serif',
        fontSize: 6.5,
        letterSpacing: 0,
        bold: true,
        italic: false,
        underline: false,
        align: 'middle',
        fill: '#1e293b',
        stroke: '#ffffff',
        strokeWidth: 0,
        x: 52,
        y: 23,
        opacity: 1,
      },
      {
        id: 'txt2',
        name: 'Texto 2',
        short: 'T2',
        type: 'text',
        visible: true,
        text: 'Turma • Escola',
        fontFamily: 'Arial, sans-serif',
        fontSize: 4,
        letterSpacing: 0,
        bold: false,
        italic: false,
        underline: false,
        align: 'middle',
        fill: '#475569',
        stroke: '#ffffff',
        strokeWidth: 0,
        x: 52,
        y: 32,
        opacity: 1,
      },
    ],
  };

  // DOM refs
  const el = {
    presetSelect: document.getElementById('presetSelect'),
    customSizeBox: document.getElementById('customSizeBox'),
    labelWidthMm: document.getElementById('labelWidthMm'),
    labelHeightMm: document.getElementById('labelHeightMm'),
    exportMenu: document.getElementById('exportMenu'),
    newProjectBtn: document.getElementById('newProjectBtn'),
    exportMenuBtn: document.getElementById('exportMenuBtn'),
    exportDropdown: document.getElementById('exportDropdown'),
    exportJpegBtn: document.getElementById('exportJpegBtn'),
    exportPngBtn: document.getElementById('exportPngBtn'),
    exportSvgBtn: document.getElementById('exportSvgBtn'),
    saveProjectBtn: document.getElementById('saveProjectBtn'),
    loadProjectBtn: document.getElementById('loadProjectBtn'),
    loadProjectInput: document.getElementById('loadProjectInput'),
    layerList: document.getElementById('layerList'),
    includeBorder: document.getElementById('includeBorder'),
    borderRadius: document.getElementById('borderRadius'),
    borderColor: document.getElementById('borderColor'),
    zoomOutBtn: document.getElementById('zoomOutBtn'),
    zoomInBtn: document.getElementById('zoomInBtn'),
    zoomResetBtn: document.getElementById('zoomResetBtn'),
    zoomLabel: document.getElementById('zoomLabel'),
    stageInfo: document.getElementById('stageInfo'),
    undoBtn: document.getElementById('undoBtn'),
    centerLayerBtn: document.getElementById('centerLayerBtn'),
    toggleGridBtn: document.getElementById('toggleGridBtn'),
    canvasViewport: document.getElementById('canvasViewport'),
    editorSvg: document.getElementById('editorSvg'),
    clipRect: document.getElementById('clipRect'),
    cardBase: document.getElementById('cardBase'),
    contentGroup: document.getElementById('contentGroup'),
    cutBorder: document.getElementById('cutBorder'),
    gridOverlay: document.getElementById('gridOverlay'),
    selectionOverlay: document.getElementById('selectionOverlay'),
    guidesOverlay: document.getElementById('guidesOverlay'),
    inspectorTitle: document.getElementById('inspectorTitle'),
    inspectorType: document.getElementById('inspectorType'),
    imageControls: document.getElementById('imageControls'),
    textControls: document.getElementById('textControls'),
    imageFileInput: document.getElementById('imageFileInput'),
    uploadBtn: document.getElementById('uploadBtn'),
    uploadMeta: document.getElementById('uploadMeta'),
    fillCanvasBtn: document.getElementById('fillCanvasBtn'),
    clearImageBtn: document.getElementById('clearImageBtn'),
    imgX: document.getElementById('imgX'),
    imgY: document.getElementById('imgY'),
    imgW: document.getElementById('imgW'),
    imgH: document.getElementById('imgH'),
    lockAspect: document.getElementById('lockAspect'),
    imgScaleSlider: document.getElementById('imgScaleSlider'),
    imgScaleVal: document.getElementById('imgScaleVal'),
    imgOpacitySlider: document.getElementById('imgOpacitySlider'),
    imgOpacityVal: document.getElementById('imgOpacityVal'),
    bgColorSection: document.getElementById('bgColorSection'),
    bgSolidColor: document.getElementById('bgSolidColor'),
    bgSolidColorText: document.getElementById('bgSolidColorText'),
    bgRemoveSection: document.getElementById('bgRemoveSection'),
    bgRemoveTol: document.getElementById('bgRemoveTol'),
    bgRemoveTolVal: document.getElementById('bgRemoveTolVal'),
    removeBgAutoBtn: document.getElementById('removeBgAutoBtn'),
    bgRemoveColor: document.getElementById('bgRemoveColor'),
    removeBgColorBtn: document.getElementById('removeBgColorBtn'),
    restoreOriginalBtn: document.getElementById('restoreOriginalBtn'),
    textContent: document.getElementById('textContent'),
    textFont: document.getElementById('textFont'),
    textSize: document.getElementById('textSize'),
    textLetterSpacing: document.getElementById('textLetterSpacing'),
    textBoldBtn: document.getElementById('textBoldBtn'),
    textItalicBtn: document.getElementById('textItalicBtn'),
    textUnderlineBtn: document.getElementById('textUnderlineBtn'),
    textColor: document.getElementById('textColor'),
    textStrokeColor: document.getElementById('textStrokeColor'),
    textStrokeWidth: document.getElementById('textStrokeWidth'),
    textStrokeWidthVal: document.getElementById('textStrokeWidthVal'),
    textX: document.getElementById('textX'),
    textY: document.getElementById('textY'),
    textOpacitySlider: document.getElementById('textOpacitySlider'),
    textOpacityVal: document.getElementById('textOpacityVal'),
    moveUpBtn: document.getElementById('moveUpBtn'),
    moveDownBtn: document.getElementById('moveDownBtn'),
    stepper: document.getElementById('stepper'),
    layerOrderSection: document.getElementById('layerOrderSection'),
    previewControls: document.getElementById('previewControls'),
    previewExportBtn: document.getElementById('previewExportBtn'),
    prevStepBtn: document.getElementById('prevStepBtn'),
    nextStepBtn: document.getElementById('nextStepBtn'),
  };

  // Snapshot of initial defaults for "Novo projeto"
  const DEFAULT_PROJECT = {
    widthMm: state.widthMm,
    heightMm: state.heightMm,
    borderRadius: state.borderRadius,
    includeBorder: state.includeBorder,
    borderColor: state.borderColor,
    bgSolidColor: state.bgSolidColor,
    layers: state.layers.map((l) => ({ ...l })),
  };

  // Undo history
  const MAX_HISTORY = 50;
  const history = [];

  function snapshotState() {
    return {
      widthMm: state.widthMm,
      heightMm: state.heightMm,
      borderRadius: state.borderRadius,
      includeBorder: state.includeBorder,
      borderColor: state.borderColor,
      bgSolidColor: state.bgSolidColor,
      currentStep: state.currentStep,
      selectedId: state.selectedId,
      layers: state.layers.map((l) => ({ ...l })),
    };
  }

  function updateUndoBtn() {
    if (el.undoBtn) el.undoBtn.disabled = history.length === 0;
  }

  function pushHistory(snap = snapshotState()) {
    history.push(snap);
    if (history.length > MAX_HISTORY) history.shift();
    updateUndoBtn();
  }

  function syncGlobalInputs() {
    el.labelWidthMm.value = String(state.widthMm);
    el.labelHeightMm.value = String(state.heightMm);
    el.includeBorder.checked = state.includeBorder;
    el.borderRadius.value = String(state.borderRadius);
    el.borderColor.value = state.borderColor;
    const presetKey = `${state.widthMm}x${state.heightMm}`;
    const hasPreset = [...el.presetSelect.options].some((o) => o.value === presetKey);
    el.presetSelect.value = hasPreset ? presetKey : 'custom';
    el.customSizeBox.hidden = hasPreset;
  }

  function undo() {
    if (history.length === 0) return;
    const prev = history.pop();
    state.widthMm = prev.widthMm;
    state.heightMm = prev.heightMm;
    state.borderRadius = prev.borderRadius;
    state.includeBorder = prev.includeBorder;
    state.borderColor = prev.borderColor;
    state.bgSolidColor = prev.bgSolidColor;
    state.currentStep = prev.currentStep;
    state.selectedId = prev.selectedId;
    state.layers = prev.layers.map((l) => ({ ...l }));
    syncGlobalInputs();
    syncAll();
    updateUndoBtn();
  }

  function trackUndoOnFirstInput(node) {
    if (!node) return;
    let pending = null;
    const capture = () => {
      pending = snapshotState();
    };
    node.addEventListener('focus', capture);
    node.addEventListener('pointerdown', capture);
    node.addEventListener('input', () => {
      if (pending) {
        pushHistory(pending);
        pending = null;
      }
    });
  }

  function isPreviewStep() {
    return STEPS[state.currentStep]?.id === 'preview';
  }

  function goToStep(index) {
    state.currentStep = Math.max(0, Math.min(STEPS.length - 1, index));
    const step = STEPS[state.currentStep];
    if (step.id !== 'preview') {
      state.selectedId = step.id;
    }
    syncAll();
  }

  function renderStepper() {
    if (!el.stepper) return;
    el.stepper.innerHTML = '';
    STEPS.forEach((step, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-btn';
      if (idx === state.currentStep) btn.classList.add('active');
      else if (idx < state.currentStep) btn.classList.add('done');

      btn.innerHTML = `<span class="step-num">${idx < state.currentStep ? '✓' : idx + 1}</span><span>${step.label}</span>`;
      btn.addEventListener('click', () => goToStep(idx));
      el.stepper.appendChild(btn);
    });

    if (el.prevStepBtn) el.prevStepBtn.disabled = state.currentStep === 0;
    if (el.nextStepBtn) {
      el.nextStepBtn.disabled = state.currentStep === STEPS.length - 1;
      el.nextStepBtn.textContent =
        state.currentStep === STEPS.length - 2 ? 'Pré-visualizar →' : 'Próximo →';
    }
  }

  function getSelectedLayer() {
    return state.layers.find((l) => l.id === state.selectedId) || state.layers[0];
  }

  function svgEl(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    return node;
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function computeDisplayScale() {
    const isMobile = window.innerWidth <= 640;
    const pad = isMobile ? 12 : 64;
    const vw = Math.max(200, el.canvasViewport.clientWidth - pad);
    const vh = Math.max(120, el.canvasViewport.clientHeight - pad);
    const basePxPerMm = Math.min(vw / state.widthMm, vh / state.heightMm);
    return Math.max(2, basePxPerMm * state.zoom);
  }

  function renderCanvas() {
    const pxPerMm = computeDisplayScale();
    const wPx = Math.round(state.widthMm * pxPerMm);
    const hPx = Math.round(state.heightMm * pxPerMm);

    el.editorSvg.setAttribute('width', String(wPx));
    el.editorSvg.setAttribute('height', String(hPx));
    el.editorSvg.setAttribute('viewBox', `0 0 ${state.widthMm} ${state.heightMm}`);

    const rx = Math.min(state.borderRadius, state.widthMm / 2, state.heightMm / 2);

    el.clipRect.setAttribute('width', String(state.widthMm));
    el.clipRect.setAttribute('height', String(state.heightMm));
    el.clipRect.setAttribute('rx', String(rx));
    el.clipRect.setAttribute('ry', String(rx));

    el.cardBase.setAttribute('width', String(state.widthMm));
    el.cardBase.setAttribute('height', String(state.heightMm));
    el.cardBase.setAttribute('rx', String(rx));
    el.cardBase.setAttribute('ry', String(rx));
    el.cardBase.setAttribute('fill', state.bgSolidColor);

    el.cutBorder.setAttribute('x', '0.15');
    el.cutBorder.setAttribute('y', '0.15');
    el.cutBorder.setAttribute('width', String(Math.max(1, state.widthMm - 0.3)));
    el.cutBorder.setAttribute('height', String(Math.max(1, state.heightMm - 0.3)));
    el.cutBorder.setAttribute('rx', String(rx));
    el.cutBorder.setAttribute('ry', String(rx));
    el.cutBorder.setAttribute('stroke', state.borderColor);
    el.cutBorder.toggleAttribute('hidden', !state.includeBorder);

    el.gridOverlay.setAttribute('width', String(state.widthMm));
    el.gridOverlay.setAttribute('height', String(state.heightMm));
    el.gridOverlay.toggleAttribute('hidden', !state.showGrid || isPreviewStep());

    el.stageInfo.textContent = `${state.widthMm} × ${state.heightMm} mm`;
    el.zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;

    // Render layers
    el.contentGroup.innerHTML = '';
    for (const layer of state.layers) {
      if (!layer.visible) continue;
      if (layer.type === 'image') {
        if (!layer.dataUrl) continue;
        const imgNode = svgEl('image', {
          x: layer.x,
          y: layer.y,
          width: layer.width,
          height: layer.height,
          opacity: layer.opacity,
          preserveAspectRatio: 'none',
          'data-layer-id': layer.id,
          class: 'layer-draggable',
        });
        imgNode.setAttribute('href', layer.dataUrl);
        imgNode.setAttributeNS(XLINK_NS, 'xlink:href', layer.dataUrl);
        el.contentGroup.appendChild(imgNode);
      } else if (layer.type === 'text') {
        const lines = (layer.text || '').split('\n');
        const textNode = svgEl('text', {
          x: layer.x,
          y: layer.y,
          'font-family': layer.fontFamily,
          'font-size': layer.fontSize,
          'font-weight': layer.bold ? 'bold' : 'normal',
          'font-style': layer.italic ? 'italic' : 'normal',
          'text-decoration': layer.underline ? 'underline' : 'none',
          'text-anchor': layer.align,
          'letter-spacing': layer.letterSpacing,
          fill: layer.fill,
          opacity: layer.opacity,
          'dominant-baseline': 'middle',
          'data-layer-id': layer.id,
          class: 'layer-draggable',
        });
        if (layer.strokeWidth > 0) {
          textNode.setAttribute('stroke', layer.stroke);
          textNode.setAttribute('stroke-width', String(layer.strokeWidth));
          textNode.setAttribute('paint-order', 'stroke fill');
        }
        const lineHeight = layer.fontSize * 1.2;
        const offsetStart = -((lines.length - 1) * lineHeight) / 2;
        lines.forEach((line, idx) => {
          const tspan = svgEl('tspan', {
            x: layer.x,
            y: layer.y + offsetStart + idx * lineHeight,
          });
          tspan.textContent = line || ' ';
          textNode.appendChild(tspan);
        });
        el.contentGroup.appendChild(textNode);
      }
    }

    renderSelectionOverlay();
    renderGuidesOverlay();
  }

  let activeGuides = [];

  function renderGuidesOverlay() {
    if (!el.guidesOverlay) return;
    el.guidesOverlay.innerHTML = '';
    if (isPreviewStep() || activeGuides.length === 0) return;

    const strokeW = Math.max(0.2, Math.min(state.widthMm, state.heightMm) * 0.0045);
    const dash = `${strokeW * 4} ${strokeW * 2.5}`;

    for (const guide of activeGuides) {
      if (guide.axis === 'x') {
        el.guidesOverlay.appendChild(
          svgEl('line', {
            x1: guide.pos,
            y1: 0,
            x2: guide.pos,
            y2: state.heightMm,
            stroke: '#0ea5e9',
            'stroke-width': strokeW,
            'stroke-dasharray': dash,
          })
        );
      } else {
        el.guidesOverlay.appendChild(
          svgEl('line', {
            x1: 0,
            y1: guide.pos,
            x2: state.widthMm,
            y2: guide.pos,
            stroke: '#0ea5e9',
            'stroke-width': strokeW,
            'stroke-dasharray': dash,
          })
        );
      }
    }
  }

  function getLayerBox(layer) {
    if (!layer || !layer.visible) return null;
    if (layer.type === 'image') {
      if (!layer.dataUrl) return null;
      return {
        left: layer.x,
        centerX: layer.x + layer.width / 2,
        right: layer.x + layer.width,
        top: layer.y,
        centerY: layer.y + layer.height / 2,
        bottom: layer.y + layer.height,
        width: layer.width,
        height: layer.height,
      };
    }
    const target = el.contentGroup.querySelector(`[data-layer-id="${layer.id}"]`);
    if (!target) return null;
    try {
      const b = target.getBBox();
      return {
        left: b.x,
        centerX: b.x + b.width / 2,
        right: b.x + b.width,
        top: b.y,
        centerY: b.y + b.height / 2,
        bottom: b.y + b.height,
        width: b.width,
        height: b.height,
      };
    } catch {
      return null;
    }
  }

  function collectSnapTargets(excludeId) {
    const xs = [0, state.widthMm / 2, state.widthMm];
    const ys = [0, state.heightMm / 2, state.heightMm];

    for (const layer of state.layers) {
      if (layer.id === excludeId || !layer.visible) continue;
      const box = getLayerBox(layer);
      if (!box) continue;
      xs.push(box.left, box.centerX, box.right);
      ys.push(box.top, box.centerY, box.bottom);
    }
    return { xs, ys };
  }

  function findBestSnap(anchors, targets, tol) {
    let best = null;
    for (const anchor of anchors) {
      for (const target of targets) {
        const diff = target - anchor;
        const abs = Math.abs(diff);
        if (abs <= tol && (!best || abs < best.abs)) {
          best = { diff, target, abs };
        }
      }
    }
    return best;
  }

  function renderSelectionOverlay() {
    el.selectionOverlay.innerHTML = '';
    if (isPreviewStep()) return;
    const layer = getSelectedLayer();
    if (!layer || !layer.visible) return;

    const strokeW = Math.max(0.25, Math.min(state.widthMm, state.heightMm) * 0.006);
    const handleSize = Math.max(1.8, Math.min(state.widthMm, state.heightMm) * 0.045);

    if (layer.type === 'image' && layer.dataUrl) {
      const box = svgEl('rect', {
        x: layer.x,
        y: layer.y,
        width: layer.width,
        height: layer.height,
        fill: 'none',
        stroke: '#4f46e5',
        'stroke-width': strokeW,
        'stroke-dasharray': `${strokeW * 3} ${strokeW * 2}`,
      });
      el.selectionOverlay.appendChild(box);

      const handle = svgEl('rect', {
        x: layer.x + layer.width - handleSize / 2,
        y: layer.y + layer.height - handleSize / 2,
        width: handleSize,
        height: handleSize,
        rx: strokeW,
        fill: '#4f46e5',
        stroke: '#ffffff',
        'stroke-width': strokeW * 0.8,
        'pointer-events': 'all',
        'data-resize-id': layer.id,
        class: 'handle-rect',
      });
      el.selectionOverlay.appendChild(handle);
    } else if (layer.type === 'text') {
      const target = el.contentGroup.querySelector(`[data-layer-id="${layer.id}"]`);
      if (!target) return;
      try {
        const bbox = target.getBBox();
        const pad = 1.2;
        const box = svgEl('rect', {
          x: bbox.x - pad,
          y: bbox.y - pad,
          width: Math.max(4, bbox.width + pad * 2),
          height: Math.max(4, bbox.height + pad * 2),
          fill: 'none',
          stroke: '#4f46e5',
          'stroke-width': strokeW,
          'stroke-dasharray': `${strokeW * 3} ${strokeW * 2}`,
        });
        el.selectionOverlay.appendChild(box);
      } catch {
        // Ignore getBBox errors on empty nodes
      }
    }
  }

  function renderLayerList() {
    el.layerList.innerHTML = '';
    // Display top-to-bottom visually (reverse of SVG paint order)
    const reversed = [...state.layers].reverse();
    for (const layer of reversed) {
      const li = document.createElement('li');
      li.className = 'layer-item';
      if (layer.id === state.selectedId) li.classList.add('active');
      if (!layer.visible) li.classList.add('hidden-layer');

      const sub =
        layer.type === 'text'
          ? (layer.text || 'Sem texto').replace(/\n/g, ' ')
          : layer.fileName || (layer.isBackground ? `Cor: ${state.bgSolidColor}` : 'Sem imagem');

      li.innerHTML = `
        <div class="layer-dot">${layer.short}</div>
        <div class="layer-info">
          <div class="layer-name">${layer.name}</div>
          <div class="layer-sub"></div>
        </div>
        <button type="button" class="layer-vis-btn" title="${layer.visible ? 'Ocultar' : 'Mostrar'}">${layer.visible ? '👁' : '🚫'}</button>
      `;
      li.querySelector('.layer-sub').textContent = sub;

      li.addEventListener('click', (e) => {
        if (e.target.closest('.layer-vis-btn')) return;
        const stepIdx = STEPS.findIndex((s) => s.id === layer.id);
        if (stepIdx >= 0) state.currentStep = stepIdx;
        state.selectedId = layer.id;
        syncAll();
      });

      li.querySelector('.layer-vis-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        pushHistory();
        layer.visible = !layer.visible;
        syncAll();
      });

      el.layerList.appendChild(li);
    }
  }

  function renderInspector() {
    if (isPreviewStep()) {
      el.inspectorTitle.textContent = 'Pré-visualização';
      el.inspectorType.textContent = 'Final';
      el.imageControls.hidden = true;
      el.textControls.hidden = true;
      if (el.layerOrderSection) el.layerOrderSection.hidden = true;
      if (el.previewControls) el.previewControls.hidden = false;
      return;
    }

    if (el.layerOrderSection) el.layerOrderSection.hidden = false;
    if (el.previewControls) el.previewControls.hidden = true;

    const layer = getSelectedLayer();
    el.inspectorTitle.textContent = layer.name;
    el.inspectorType.textContent = layer.type === 'text' ? 'Texto' : 'Imagem';

    if (layer.type === 'image') {
      el.imageControls.hidden = false;
      el.textControls.hidden = true;
      el.bgColorSection.hidden = !layer.isBackground;
      if (el.bgRemoveSection) el.bgRemoveSection.hidden = Boolean(layer.isBackground);
      if (el.restoreOriginalBtn) el.restoreOriginalBtn.disabled = !layer.originalDataUrl || layer.originalDataUrl === layer.dataUrl;
      if (el.removeBgAutoBtn) el.removeBgAutoBtn.disabled = !layer.dataUrl;
      if (el.removeBgColorBtn) el.removeBgColorBtn.disabled = !layer.dataUrl;

      el.uploadMeta.textContent = layer.fileName ? layer.fileName : 'Nenhuma imagem carregada';
      el.imgX.value = round1(layer.x);
      el.imgY.value = round1(layer.y);
      el.imgW.value = round1(layer.width);
      el.imgH.value = round1(layer.height);
      el.lockAspect.checked = layer.lockAspect;

      const baseScale = layer.naturalW ? Math.round((layer.width / layer.naturalW) * 100) : 100;
      el.imgScaleSlider.value = String(Math.max(10, Math.min(250, baseScale)));
      el.imgScaleVal.textContent = `${baseScale}%`;

      const op = Math.round(layer.opacity * 100);
      el.imgOpacitySlider.value = String(op);
      el.imgOpacityVal.textContent = `${op}%`;

      el.bgSolidColor.value = state.bgSolidColor;
      el.bgSolidColorText.textContent = state.bgSolidColor;
    } else {
      el.imageControls.hidden = true;
      el.textControls.hidden = false;

      el.textContent.value = layer.text;
      el.textFont.value = layer.fontFamily;
      el.textSize.value = layer.fontSize;
      el.textLetterSpacing.value = layer.letterSpacing;
      el.textBoldBtn.classList.toggle('active', layer.bold);
      el.textItalicBtn.classList.toggle('active', layer.italic);
      el.textUnderlineBtn.classList.toggle('active', layer.underline);
      document.querySelectorAll('[data-align]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.align === layer.align);
      });
      el.textColor.value = layer.fill;
      el.textStrokeColor.value = layer.stroke;
      el.textStrokeWidth.value = layer.strokeWidth;
      el.textStrokeWidthVal.textContent = `${Number(layer.strokeWidth).toFixed(1)} mm`;
      el.textX.value = round1(layer.x);
      el.textY.value = round1(layer.y);

      const op = Math.round(layer.opacity * 100);
      el.textOpacitySlider.value = String(op);
      el.textOpacityVal.textContent = `${op}%`;
    }

    const idx = state.layers.findIndex((l) => l.id === layer.id);
    el.moveUpBtn.disabled = idx === state.layers.length - 1;
    el.moveDownBtn.disabled = idx === 0;
  }

  function syncAll() {
    renderStepper();
    renderLayerList();
    renderCanvas();
    renderInspector();
  }

  // Convert client pointer to SVG mm coordinates
  function clientToSvgMm(clientX, clientY) {
    const pt = el.editorSvg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = el.editorSvg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }

  // Drag & resize interactions
  let dragState = null;

  el.editorSvg.addEventListener('pointerdown', (e) => {
    const resizeId = e.target.getAttribute('data-resize-id');
    if (resizeId) {
      const layer = state.layers.find((l) => l.id === resizeId);
      if (!layer) return;
      state.selectedId = layer.id;
      const start = clientToSvgMm(e.clientX, e.clientY);
      dragState = {
        mode: 'resize',
        layer,
        startX: start.x,
        startY: start.y,
        origW: layer.width,
        origH: layer.height,
        aspect: layer.width / Math.max(0.1, layer.height),
        before: snapshotState(),
        moved: false,
      };
      el.editorSvg.setPointerCapture(e.pointerId);
      syncAll();
      return;
    }

    const layerId = e.target.closest('[data-layer-id]')?.getAttribute('data-layer-id');
    if (layerId) {
      const layer = state.layers.find((l) => l.id === layerId);
      if (!layer) return;
      state.selectedId = layer.id;
      const start = clientToSvgMm(e.clientX, e.clientY);
      const origBox = getLayerBox(layer);
      dragState = {
        mode: 'move',
        layer,
        startX: start.x,
        startY: start.y,
        origX: layer.x,
        origY: layer.y,
        origBox,
        snapTargets: collectSnapTargets(layer.id),
        before: snapshotState(),
        moved: false,
      };
      el.editorSvg.setPointerCapture(e.pointerId);
      syncAll();
    }
  });

  el.editorSvg.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const curr = clientToSvgMm(e.clientX, e.clientY);
    const dx = curr.x - dragState.startX;
    const dy = curr.y - dragState.startY;
    const layer = dragState.layer;

    if (dragState.mode === 'move') {
      let nx = dragState.origX + dx;
      let ny = dragState.origY + dy;
      activeGuides = [];

      if (dragState.origBox && dragState.snapTargets) {
        const tol = Math.max(1.2, Math.min(state.widthMm, state.heightMm) * 0.025);
        const shiftX = nx - dragState.origX;
        const shiftY = ny - dragState.origY;
        const b = dragState.origBox;

        const snapX = findBestSnap(
          [b.left + shiftX, b.centerX + shiftX, b.right + shiftX],
          dragState.snapTargets.xs,
          tol
        );
        if (snapX) {
          nx += snapX.diff;
          activeGuides.push({ axis: 'x', pos: snapX.target });
        }

        const snapY = findBestSnap(
          [b.top + shiftY, b.centerY + shiftY, b.bottom + shiftY],
          dragState.snapTargets.ys,
          tol
        );
        if (snapY) {
          ny += snapY.diff;
          activeGuides.push({ axis: 'y', pos: snapY.target });
        }
      }

      nx = round1(nx);
      ny = round1(ny);
      if (nx !== layer.x || ny !== layer.y) dragState.moved = true;
      layer.x = nx;
      layer.y = ny;
    } else if (dragState.mode === 'resize') {
      let newW = Math.max(2, dragState.origW + dx);
      let newH = Math.max(2, dragState.origH + dy);
      if (layer.lockAspect) {
        newH = newW / dragState.aspect;
      }
      const nw = round1(newW);
      const nh = round1(newH);
      if (nw !== layer.width || nh !== layer.height) dragState.moved = true;
      layer.width = nw;
      layer.height = nh;
    }

    renderCanvas();
    renderInspector();
  });

  el.editorSvg.addEventListener('pointerup', () => {
    if (dragState && dragState.moved && dragState.before) {
      pushHistory(dragState.before);
    }
    dragState = null;
    if (activeGuides.length) {
      activeGuides = [];
      renderGuidesOverlay();
    }
  });

  el.editorSvg.addEventListener('pointercancel', () => {
    dragState = null;
    if (activeGuides.length) {
      activeGuides = [];
      renderGuidesOverlay();
    }
  });

  // Preset & size controls
  el.presetSelect.addEventListener('change', () => {
    const val = el.presetSelect.value;
    if (val === 'custom') {
      el.customSizeBox.hidden = false;
      return;
    }
    el.customSizeBox.hidden = true;
    pushHistory();
    const [w, h] = val.split('x').map(Number);
    state.widthMm = w;
    state.heightMm = h;
    el.labelWidthMm.value = String(w);
    el.labelHeightMm.value = String(h);
    renderCanvas();
  });

  [el.labelWidthMm, el.labelHeightMm].forEach((input) => {
    input.addEventListener('input', () => {
      state.widthMm = Math.max(15, Number(el.labelWidthMm.value) || 80);
      state.heightMm = Math.max(10, Number(el.labelHeightMm.value) || 50);
      renderCanvas();
    });
  });

  // Border / cut line options
  el.includeBorder.addEventListener('change', () => {
    pushHistory();
    state.includeBorder = el.includeBorder.checked;
    renderCanvas();
  });
  el.borderRadius.addEventListener('input', () => {
    state.borderRadius = Math.max(0, Number(el.borderRadius.value) || 0);
    renderCanvas();
  });
  el.borderColor.addEventListener('input', () => {
    state.borderColor = el.borderColor.value;
    renderCanvas();
  });

  // Zoom & stage controls
  el.zoomInBtn.addEventListener('click', () => {
    state.zoom = Math.min(3, round1(state.zoom + 0.15));
    renderCanvas();
  });
  el.zoomOutBtn.addEventListener('click', () => {
    state.zoom = Math.max(0.4, round1(state.zoom - 0.15));
    renderCanvas();
  });
  el.zoomResetBtn.addEventListener('click', () => {
    state.zoom = 1;
    renderCanvas();
  });
  el.toggleGridBtn.addEventListener('click', () => {
    state.showGrid = !state.showGrid;
    renderCanvas();
  });
  el.centerLayerBtn.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer) return;
    pushHistory();
    if (layer.type === 'image') {
      layer.x = round1((state.widthMm - layer.width) / 2);
      layer.y = round1((state.heightMm - layer.height) / 2);
    } else {
      layer.x = round1(state.widthMm / 2);
      layer.y = round1(state.heightMm / 2);
    }
    syncAll();
  });

  // Image upload (stored as base64 data URL so export is always embedded binary)
  el.uploadBtn.addEventListener('click', () => el.imageFileInput.click());
  el.imageFileInput.addEventListener('change', () => {
    const file = el.imageFileInput.files?.[0];
    if (!file) return;
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'image') return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        pushHistory();
        layer.dataUrl = dataUrl;
        layer.originalDataUrl = dataUrl;
        layer.fileName = file.name;
        const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        if (layer.isBackground) {
          layer.x = 0;
          layer.y = 0;
          layer.width = state.widthMm;
          layer.height = state.heightMm;
          layer.naturalW = state.widthMm;
          layer.naturalH = state.heightMm;
        } else {
          const maxH = state.heightMm * 0.65;
          const maxW = state.widthMm * 0.5;
          let w = maxH * aspect;
          let h = maxH;
          if (w > maxW) {
            w = maxW;
            h = w / aspect;
          }
          layer.width = round1(w);
          layer.height = round1(h);
          layer.naturalW = round1(w);
          layer.naturalH = round1(h);
          layer.x = round1((state.widthMm - layer.width) / 2);
          layer.y = round1((state.heightMm - layer.height) / 2);
        }
        syncAll();
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
    el.imageFileInput.value = '';
  });

  el.fillCanvasBtn.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'image') return;
    pushHistory();
    layer.x = 0;
    layer.y = 0;
    layer.width = state.widthMm;
    layer.height = state.heightMm;
    syncAll();
  });

  el.clearImageBtn.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'image') return;
    pushHistory();
    layer.dataUrl = '';
    layer.originalDataUrl = '';
    layer.fileName = '';
    syncAll();
  });

  // Background removal tools (for Imagem 1, 2, 3 — hidden on Fundo)
  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    };
  }

  function processLayerImage(layer, pixelFn) {
    const src = layer.originalDataUrl || layer.dataUrl;
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      pixelFn(imageData.data, canvas.width, canvas.height);
      ctx.putImageData(imageData, 0, 0);
      pushHistory();
      layer.dataUrl = canvas.toDataURL('image/png');
      syncAll();
    };
    img.src = src;
  }

  el.bgRemoveTol?.addEventListener('input', () => {
    if (el.bgRemoveTolVal) el.bgRemoveTolVal.textContent = el.bgRemoveTol.value;
  });

  el.removeBgAutoBtn?.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'image' || layer.isBackground || !layer.dataUrl) return;
    const tol = Number(el.bgRemoveTol?.value || 42);

    // Flood-fill from edges removing neutral light pixels (white, light gray & fake checkerboard)
    processLayerImage(layer, (data, w, h) => {
      const isNeutralBg = (idx) => {
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];
        if (a === 0) return true;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const chroma = max - min;
        const lum = (r + g + b) / 3;
        return chroma <= tol * 0.65 && lum >= Math.max(120, 255 - tol * 2.2);
      };

      const visited = new Uint8Array(w * h);
      const stack = [];
      const push = (x, y) => {
        const pos = y * w + x;
        if (visited[pos]) return;
        const idx = pos * 4;
        if (!isNeutralBg(idx)) return;
        visited[pos] = 1;
        stack.push(pos);
      };

      for (let x = 0; x < w; x++) {
        push(x, 0);
        push(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        push(0, y);
        push(w - 1, y);
      }

      while (stack.length) {
        const pos = stack.pop();
        data[pos * 4 + 3] = 0;
        const x = pos % w;
        const y = (pos - x) / w;
        if (x > 0) push(x - 1, y);
        if (x < w - 1) push(x + 1, y);
        if (y > 0) push(x, y - 1);
        if (y < h - 1) push(x, y + 1);
      }
    });
  });

  el.removeBgColorBtn?.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'image' || layer.isBackground || !layer.dataUrl) return;
    const tol = Number(el.bgRemoveTol?.value || 42);
    const target = hexToRgb(el.bgRemoveColor?.value || '#ffffff');
    const maxDist = tol * 2.55;

    processLayerImage(layer, (data) => {
      for (let i = 0; i < data.length; i += 4) {
        const dr = data[i] - target.r;
        const dg = data[i + 1] - target.g;
        const db = data[i + 2] - target.b;
        const dist = Math.sqrt(dr * dr + dg * dg + db * db);
        if (dist <= maxDist) {
          data[i + 3] = 0;
        }
      }
    });
  });

  el.restoreOriginalBtn?.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || !layer.originalDataUrl) return;
    pushHistory();
    layer.dataUrl = layer.originalDataUrl;
    syncAll();
  });

  // Image numeric/slider controls
  [el.imgX, el.imgY, el.imgW, el.imgH].forEach((input) => {
    input.addEventListener('input', () => {
      const layer = getSelectedLayer();
      if (!layer || layer.type !== 'image') return;
      if (input === el.imgX) layer.x = Number(input.value) || 0;
      if (input === el.imgY) layer.y = Number(input.value) || 0;
      if (input === el.imgW) {
        const w = Math.max(1, Number(input.value) || 1);
        if (layer.lockAspect && layer.width > 0) {
          layer.height = round1((layer.height / layer.width) * w);
          el.imgH.value = layer.height;
        }
        layer.width = round1(w);
      }
      if (input === el.imgH) {
        const h = Math.max(1, Number(input.value) || 1);
        if (layer.lockAspect && layer.height > 0) {
          layer.width = round1((layer.width / layer.height) * h);
          el.imgW.value = layer.width;
        }
        layer.height = round1(h);
      }
      renderCanvas();
    });
  });

  el.lockAspect.addEventListener('change', () => {
    const layer = getSelectedLayer();
    if (layer && layer.type === 'image') {
      pushHistory();
      layer.lockAspect = el.lockAspect.checked;
    }
  });

  el.imgScaleSlider.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'image') return;
    const pct = Number(el.imgScaleSlider.value);
    const factor = pct / 100;
    layer.width = round1(Math.max(1, layer.naturalW * factor));
    layer.height = round1(Math.max(1, layer.naturalH * factor));
    el.imgW.value = layer.width;
    el.imgH.value = layer.height;
    el.imgScaleVal.textContent = `${pct}%`;
    renderCanvas();
  });

  el.imgOpacitySlider.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'image') return;
    const pct = Number(el.imgOpacitySlider.value);
    layer.opacity = pct / 100;
    el.imgOpacityVal.textContent = `${pct}%`;
    renderCanvas();
  });

  el.bgSolidColor.addEventListener('input', () => {
    state.bgSolidColor = el.bgSolidColor.value;
    el.bgSolidColorText.textContent = state.bgSolidColor;
    renderLayerList();
    renderCanvas();
  });

  // Text controls
  el.textContent.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    layer.text = el.textContent.value;
    renderLayerList();
    renderCanvas();
  });

  el.textFont.addEventListener('change', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    pushHistory();
    layer.fontFamily = el.textFont.value;
    renderCanvas();
  });

  el.textSize.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    layer.fontSize = Math.max(1, Number(el.textSize.value) || 4);
    renderCanvas();
  });

  el.textLetterSpacing.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    layer.letterSpacing = Number(el.textLetterSpacing.value) || 0;
    renderCanvas();
  });

  el.textBoldBtn.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    pushHistory();
    layer.bold = !layer.bold;
    syncAll();
  });

  el.textItalicBtn.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    pushHistory();
    layer.italic = !layer.italic;
    syncAll();
  });

  el.textUnderlineBtn.addEventListener('click', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    pushHistory();
    layer.underline = !layer.underline;
    syncAll();
  });

  document.querySelectorAll('[data-align]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const layer = getSelectedLayer();
      if (!layer || layer.type !== 'text') return;
      pushHistory();
      layer.align = btn.dataset.align;
      syncAll();
    });
  });

  el.textColor.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    layer.fill = el.textColor.value;
    renderCanvas();
  });

  el.textStrokeColor.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    layer.stroke = el.textStrokeColor.value;
    renderCanvas();
  });

  el.textStrokeWidth.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    layer.strokeWidth = Number(el.textStrokeWidth.value) || 0;
    el.textStrokeWidthVal.textContent = `${layer.strokeWidth.toFixed(1)} mm`;
    renderCanvas();
  });

  [el.textX, el.textY].forEach((input) => {
    input.addEventListener('input', () => {
      const layer = getSelectedLayer();
      if (!layer || layer.type !== 'text') return;
      if (input === el.textX) layer.x = Number(input.value) || 0;
      if (input === el.textY) layer.y = Number(input.value) || 0;
      renderCanvas();
    });
  });

  el.textOpacitySlider.addEventListener('input', () => {
    const layer = getSelectedLayer();
    if (!layer || layer.type !== 'text') return;
    const pct = Number(el.textOpacitySlider.value);
    layer.opacity = pct / 100;
    el.textOpacityVal.textContent = `${pct}%`;
    renderCanvas();
  });

  // Layer ordering
  el.moveUpBtn.addEventListener('click', () => {
    const idx = state.layers.findIndex((l) => l.id === state.selectedId);
    if (idx < 0 || idx >= state.layers.length - 1) return;
    pushHistory();
    [state.layers[idx], state.layers[idx + 1]] = [state.layers[idx + 1], state.layers[idx]];
    syncAll();
  });

  el.moveDownBtn.addEventListener('click', () => {
    const idx = state.layers.findIndex((l) => l.id === state.selectedId);
    if (idx <= 0) return;
    pushHistory();
    [state.layers[idx], state.layers[idx - 1]] = [state.layers[idx - 1], state.layers[idx]];
    syncAll();
  });

  // Export helpers (SVG, PNG, JPEG) & Project save/load
  const PROJECT_FORMAT = 'etiquetas-escolares-project';
  const PROJECT_VERSION = 1;

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function buildExportSvgXml() {
    const w = state.widthMm;
    const h = state.heightMm;
    const rx = Math.min(state.borderRadius, w / 2, h / 2);

    const out = svgEl('svg', {
      xmlns: SVG_NS,
      'xmlns:xlink': XLINK_NS,
      width: `${w}mm`,
      height: `${h}mm`,
      viewBox: `0 0 ${w} ${h}`,
    });

    const defs = svgEl('defs');
    const clip = svgEl('clipPath', { id: 'labelClip' });
    clip.appendChild(svgEl('rect', { x: 0, y: 0, width: w, height: h, rx, ry: rx }));
    defs.appendChild(clip);
    out.appendChild(defs);

    out.appendChild(
      svgEl('rect', {
        x: 0,
        y: 0,
        width: w,
        height: h,
        rx,
        ry: rx,
        fill: state.bgSolidColor,
      })
    );

    const group = svgEl('g', { 'clip-path': 'url(#labelClip)' });

    for (const layer of state.layers) {
      if (!layer.visible) continue;
      if (layer.type === 'image' && layer.dataUrl) {
        const img = svgEl('image', {
          x: layer.x,
          y: layer.y,
          width: layer.width,
          height: layer.height,
          opacity: layer.opacity,
          preserveAspectRatio: 'none',
        });
        img.setAttribute('href', layer.dataUrl);
        img.setAttributeNS(XLINK_NS, 'xlink:href', layer.dataUrl);
        group.appendChild(img);
      } else if (layer.type === 'text') {
        const lines = (layer.text || '').split('\n');
        const txt = svgEl('text', {
          x: layer.x,
          y: layer.y,
          'font-family': layer.fontFamily,
          'font-size': layer.fontSize,
          'font-weight': layer.bold ? 'bold' : 'normal',
          'font-style': layer.italic ? 'italic' : 'normal',
          'text-decoration': layer.underline ? 'underline' : 'none',
          'text-anchor': layer.align,
          'letter-spacing': layer.letterSpacing,
          fill: layer.fill,
          opacity: layer.opacity,
          'dominant-baseline': 'middle',
        });
        if (layer.strokeWidth > 0) {
          txt.setAttribute('stroke', layer.stroke);
          txt.setAttribute('stroke-width', String(layer.strokeWidth));
          txt.setAttribute('paint-order', 'stroke fill');
        }
        const lineHeight = layer.fontSize * 1.2;
        const offsetStart = -((lines.length - 1) * lineHeight) / 2;
        lines.forEach((line, idx) => {
          const tspan = svgEl('tspan', {
            x: layer.x,
            y: layer.y + offsetStart + idx * lineHeight,
          });
          tspan.textContent = line || ' ';
          txt.appendChild(tspan);
        });
        group.appendChild(txt);
      }
    }

    out.appendChild(group);

    if (state.includeBorder) {
      out.appendChild(
        svgEl('rect', {
          x: 0.15,
          y: 0.15,
          width: Math.max(1, w - 0.3),
          height: Math.max(1, h - 0.3),
          rx,
          ry: rx,
          fill: 'none',
          stroke: state.borderColor,
          'stroke-width': 0.3,
        })
      );
    }

    const serializer = new XMLSerializer();
    return {
      xml: '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(out),
      w,
      h,
    };
  }

  function exportAsRaster(format) {
    const { xml, w, h } = buildExportSvgXml();
    // ~300 DPI (12 px/mm)
    const pxPerMm = 12;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(w * pxPerMm);
    canvas.height = Math.round(h * pxPerMm);
    const ctx = canvas.getContext('2d');

    const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      if (format === 'jpeg') {
        ctx.fillStyle = state.bgSolidColor || '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
      const ext = format === 'jpeg' ? 'jpg' : 'png';
      canvas.toBlob(
        (blob) => {
          if (blob) triggerDownload(blob, `etiqueta-${w}x${h}mm.${ext}`);
        },
        mime,
        format === 'jpeg' ? 0.92 : undefined
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert('Não foi possível gerar a imagem a partir do SVG.');
    };
    img.src = url;
  }

  function buildProjectData() {
    return {
      format: PROJECT_FORMAT,
      version: PROJECT_VERSION,
      savedAt: new Date().toISOString(),
      label: {
        widthMm: state.widthMm,
        heightMm: state.heightMm,
        borderRadius: state.borderRadius,
        includeBorder: state.includeBorder,
        borderColor: state.borderColor,
        bgSolidColor: state.bgSolidColor,
      },
      layers: state.layers.map((l) => ({ ...l })),
    };
  }

  function applyProjectData(data) {
    if (!data || typeof data !== 'object') {
      throw new Error('Arquivo JSON inválido.');
    }
    if (data.format !== PROJECT_FORMAT || !data.label || !Array.isArray(data.layers)) {
      throw new Error('Este arquivo não é um projeto válido de Etiquetas Escolares.');
    }

    pushHistory();

    const lbl = data.label;
    state.widthMm = Math.max(15, Number(lbl.widthMm) || 80);
    state.heightMm = Math.max(10, Number(lbl.heightMm) || 50);
    state.borderRadius = Math.max(0, Number(lbl.borderRadius) || 0);
    state.includeBorder = Boolean(lbl.includeBorder);
    state.borderColor = typeof lbl.borderColor === 'string' ? lbl.borderColor : '#d946ef';
    state.bgSolidColor = typeof lbl.bgSolidColor === 'string' ? lbl.bgSolidColor : '#ffffff';
    state.layers = data.layers.map((l) => ({ ...l }));

    if (!state.layers.some((l) => l.id === state.selectedId) && state.layers.length > 0) {
      state.selectedId = state.layers[0].id;
    }

    syncGlobalInputs();
    syncAll();
  }

  function closeExportMenu() {
    if (!el.exportDropdown || !el.exportMenuBtn) return;
    el.exportDropdown.hidden = true;
    el.exportMenuBtn.setAttribute('aria-expanded', 'false');
  }

  el.exportMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !el.exportDropdown.hidden;
    el.exportDropdown.hidden = isOpen;
    el.exportMenuBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  document.addEventListener('click', (e) => {
    if (el.exportMenu && !el.exportMenu.contains(e.target)) {
      closeExportMenu();
    }
  });

  el.exportSvgBtn?.addEventListener('click', () => {
    closeExportMenu();
    const { xml, w, h } = buildExportSvgXml();
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(blob, `etiqueta-${w}x${h}mm.svg`);
  });

  el.exportPngBtn?.addEventListener('click', () => {
    closeExportMenu();
    exportAsRaster('png');
  });

  el.exportJpegBtn?.addEventListener('click', () => {
    closeExportMenu();
    exportAsRaster('jpeg');
  });

  el.saveProjectBtn?.addEventListener('click', () => {
    closeExportMenu();
    const project = buildProjectData();
    const json = JSON.stringify(project, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    triggerDownload(blob, `projeto-etiqueta-${state.widthMm}x${state.heightMm}mm.json`);
  });

  el.newProjectBtn?.addEventListener('click', () => {
    if (!confirm('Iniciar um novo projeto? As alterações não salvas serão substituídas (você pode usar Desfazer).')) {
      return;
    }
    pushHistory();
    state.widthMm = DEFAULT_PROJECT.widthMm;
    state.heightMm = DEFAULT_PROJECT.heightMm;
    state.borderRadius = DEFAULT_PROJECT.borderRadius;
    state.includeBorder = DEFAULT_PROJECT.includeBorder;
    state.borderColor = DEFAULT_PROJECT.borderColor;
    state.bgSolidColor = DEFAULT_PROJECT.bgSolidColor;
    state.currentStep = 0;
    state.selectedId = 'bg';
    state.layers = DEFAULT_PROJECT.layers.map((l) => ({ ...l }));
    syncGlobalInputs();
    syncAll();
  });

  el.loadProjectBtn?.addEventListener('click', () => {
    el.loadProjectInput?.click();
  });

  el.loadProjectInput?.addEventListener('change', () => {
    const file = el.loadProjectInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        applyProjectData(parsed);
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Erro ao carregar o projeto.');
      }
    };
    reader.readAsText(file, 'utf-8');
    el.loadProjectInput.value = '';
  });

  el.undoBtn?.addEventListener('click', undo);

  [
    el.labelWidthMm,
    el.labelHeightMm,
    el.borderRadius,
    el.borderColor,
    el.bgSolidColor,
    el.imgX,
    el.imgY,
    el.imgW,
    el.imgH,
    el.imgScaleSlider,
    el.imgOpacitySlider,
    el.textContent,
    el.textSize,
    el.textLetterSpacing,
    el.textColor,
    el.textStrokeColor,
    el.textStrokeWidth,
    el.textX,
    el.textY,
    el.textOpacitySlider,
  ].forEach(trackUndoOnFirstInput);

  document.addEventListener('keydown', (e) => {
    const target = e.target;
    if (target && target.matches && target.matches('input, textarea, select')) return;

    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      undo();
      return;
    }

    if (isPreviewStep()) return;

    const arrowMoves = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const dir = arrowMoves[e.key];
    if (!dir) return;

    const layer = getSelectedLayer();
    if (!layer || !layer.visible) return;
    if (layer.type === 'image' && !layer.dataUrl) return;

    e.preventDefault();
    const step = e.shiftKey ? 5 : 0.5;
    pushHistory();
    layer.x = round1(layer.x + dir[0] * step);
    layer.y = round1(layer.y + dir[1] * step);
    renderCanvas();
    renderInspector();
  });

  el.prevStepBtn?.addEventListener('click', () => goToStep(state.currentStep - 1));
  el.nextStepBtn?.addEventListener('click', () => goToStep(state.currentStep + 1));
  el.previewExportBtn?.addEventListener('click', () => el.exportSvgBtn.click());

  window.addEventListener('resize', () => renderCanvas());

  // Initial render
  syncAll();
})();
