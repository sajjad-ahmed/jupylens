(function () {
  'use strict';

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  const domParser = new DOMParser();
  function safeSetHTML(el, html) {
    const doc = domParser.parseFromString(
      `<template>${html}</template>`, 'text/html'
    );
    const frag = doc.querySelector('template').content;
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(document.importNode(frag, true));
  }

  // ════════════════════════════════════════════
  //  ANSI Escape Code Parser
  // ════════════════════════════════════════════

  const ANSI_FG = {
    30:'#4f4f4f',31:'#c0392b',32:'#27ae60',33:'#f39c12',34:'#2980b9',35:'#8e44ad',36:'#16a085',37:'#bdc3c7',
    90:'#7f8c8d',91:'#e74c3c',92:'#2ecc71',93:'#f1c40f',94:'#3498db',95:'#9b59b6',96:'#1abc9c',97:'#ecf0f1'
  };
  const ANSI_BG = {
    40:'#4f4f4f',41:'#c0392b',42:'#27ae60',43:'#f39c12',44:'#2980b9',45:'#8e44ad',46:'#16a085',47:'#bdc3c7'
  };
  const ANSI_256_BASIC = [
    '#4f4f4f','#c0392b','#27ae60','#f39c12','#2980b9','#8e44ad','#16a085','#bdc3c7',
    '#7f8c8d','#e74c3c','#2ecc71','#f1c40f','#3498db','#9b59b6','#1abc9c','#ecf0f1'
  ];

  function color256(n) {
    if (n < 16) return ANSI_256_BASIC[n];
    if (n < 232) { n -= 16; return `rgb(${Math.floor(n/36)*51},${Math.floor((n%36)/6)*51},${(n%6)*51})`; }
    const v = (n - 232) * 10 + 8;
    return `rgb(${v},${v},${v})`;
  }

  function ansiToHtml(text) {
    let html = escapeHtml(text);
    let openSpans = 0;
    html = html.replace(/\x1b\[([0-9;]*)m/g, (_, codesStr) => {
      if (!codesStr || codesStr === '0') {
        const c = '</span>'.repeat(openSpans);
        openSpans = 0;
        return c;
      }
      const codes = codesStr.split(';').map(Number);
      let prefix = '';
      let style = '';
      let ci = 0;
      while (ci < codes.length) {
        const c = codes[ci];
        if (c === 0) { prefix = '</span>'.repeat(openSpans); openSpans = 0; style = ''; ci++; }
        else if (c === 1) { style += 'font-weight:bold;'; ci++; }
        else if (c === 3) { style += 'font-style:italic;'; ci++; }
        else if (c === 4) { style += 'text-decoration:underline;'; ci++; }
        else if (ANSI_FG[c]) { style += `color:${ANSI_FG[c]};`; ci++; }
        else if (ANSI_BG[c]) { style += `background:${ANSI_BG[c]};`; ci++; }
        else if (c === 38 && codes[ci+1] === 5 && codes[ci+2] !== undefined) { style += `color:${color256(codes[ci+2])};`; ci += 3; }
        else if (c === 48 && codes[ci+1] === 5 && codes[ci+2] !== undefined) { style += `background:${color256(codes[ci+2])};`; ci += 3; }
        else { ci++; }
      }
      if (style) { openSpans++; return prefix + `<span style="${style}">`; }
      return prefix;
    });
    return html + '</span>'.repeat(openSpans);
  }

  // ════════════════════════════════════════════
  //  Python Syntax Highlighter
  // ════════════════════════════════════════════

  const PY_KEYWORDS = new Set([
    'and','as','assert','async','await','break','class','continue','def','del',
    'elif','else','except','finally','for','from','global','if','import','in',
    'is','lambda','nonlocal','not','or','pass','raise','return','try','while','with','yield'
  ]);
  const PY_BUILTINS = new Set([
    'print','range','len','int','str','float','list','dict','tuple','set','type',
    'isinstance','issubclass','enumerate','zip','map','filter','sorted','reversed',
    'any','all','min','max','sum','abs','round','open','input','super','property',
    'staticmethod','classmethod','hasattr','getattr','setattr','delattr','callable',
    'iter','next','format','repr','id','hash','hex','oct','bin','chr','ord','bool',
    'bytes','bytearray','memoryview','complex','frozenset','vars','dir','globals',
    'locals','help','object','Exception','ValueError','TypeError','KeyError',
    'IndexError','AttributeError','RuntimeError','StopIteration','FileNotFoundError',
    'IOError','OSError','NameError','ZeroDivisionError','OverflowError','ImportError',
    'NotImplementedError','ArithmeticError','LookupError','SyntaxError'
  ]);

  function highlightPython(code) {
    const ph = [];
    function protect(html) { ph.push(html); return `\x00P${ph.length - 1}\x00`; }
    function span(cls, txt) { return `<span class="hl-${cls}">${escapeHtml(txt)}</span>`; }

    let t = code;
    t = t.replace(/("""[\s\S]*?"""|'''[\s\S]*?''')/g, m => protect(span('string', m)));
    t = t.replace(/((?:[fFrRbBuU]{1,2})?"(?:[^"\\]|\\.)*"|(?:[fFrRbBuU]{1,2})?'(?:[^'\\]|\\.)*')/g, m => protect(span('string', m)));
    t = t.replace(/(#.*$)/gm, m => protect(span('comment', m)));
    t = t.replace(/^(\s*@[\w.]+)/gm, m => protect(span('decorator', m)));
    t = escapeHtml(t);
    t = t.replace(/\b(True|False|None)\b/g, '<span class="hl-bool">$1</span>');
    t = t.replace(/\b(self|cls)\b/g, '<span class="hl-self">$1</span>');

    const kwRe = new RegExp('\\b(' + [...PY_KEYWORDS].join('|') + ')\\b', 'g');
    t = t.replace(kwRe, '<span class="hl-keyword">$1</span>');
    const biRe = new RegExp('\\b(' + [...PY_BUILTINS].join('|') + ')\\b', 'g');
    t = t.replace(biRe, '<span class="hl-builtin">$1</span>');
    t = t.replace(/\b(0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|\d[\d_]*\.[\d_]*(?:[eE][+-]?\d+)?|\d[\d_]*[eE][+-]?\d+|\d[\d_]*)\b/g,
      '<span class="hl-number">$1</span>');

    t = t.replace(/\x00P(\d+)\x00/g, (_, i) => ph[parseInt(i)]);
    return t;
  }

  function highlightCode(code, lang) {
    const l = (lang || '').toLowerCase();
    if (['python', 'python3', 'py', 'ipython'].includes(l) || !l) return highlightPython(code);
    return escapeHtml(code);
  }

  // ════════════════════════════════════════════
  //  Markdown Parser
  // ════════════════════════════════════════════

  function parseInline(text) {
    const codeSpans = [];
    let t = text.replace(/`([^`]+?)`/g, (_, c) => { codeSpans.push(c); return `\x01CS${codeSpans.length - 1}\x01`; });
    t = escapeHtml(t);
    t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');
    t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    t = t.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/__(.+?)__/g, '<strong>$1</strong>');
    t = t.replace(/\*(.+?)\*/g, '<em>$1</em>');
    t = t.replace(/(?<!\w)_(.+?)_(?!\w)/g, '<em>$1</em>');
    t = t.replace(/~~(.+?)~~/g, '<del>$1</del>');
    t = t.replace(/\$\$([^$]+)\$\$/g, '<span class="math-block">$1</span>');
    t = t.replace(/\$([^$\n]+?)\$/g, '<span class="math-inline">$1</span>');
    t = t.replace(/  $/gm, '<br>');
    t = t.replace(/\x01CS(\d+)\x01/g, (_, i) => `<code class="inline-code">${escapeHtml(codeSpans[parseInt(i)])}</code>`);
    return t;
  }

  function parseMarkdown(src) {
    const lines = src.split('\n');
    let html = '';
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.trim() === '') { i++; continue; }

      // Code fence
      const fenceMatch = line.match(/^(`{3,})([\w]*)/);
      if (fenceMatch) {
        const lang = fenceMatch[2];
        const fence = fenceMatch[1];
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(fence)) { codeLines.push(lines[i]); i++; }
        i++;
        const code = codeLines.join('\n');
        html += `<pre><code>${highlightCode(code, lang)}</code></pre>`;
        continue;
      }

      // Math block $$
      if (line.trim().startsWith('$$')) {
        const mathLines = [line.replace(/^\$\$/, '')];
        i++;
        while (i < lines.length && !lines[i].includes('$$')) { mathLines.push(lines[i]); i++; }
        if (i < lines.length) { mathLines.push(lines[i].replace(/\$\$.*$/, '')); i++; }
        html += `<span class="math-block">${escapeHtml(mathLines.join('\n').trim())}</span>`;
        continue;
      }

      // Heading
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        html += `<h${level}>${parseInline(headingMatch[2])}</h${level}>`;
        i++; continue;
      }

      // Horizontal rule
      if (/^([-*_])\1{2,}\s*$/.test(line.trim())) {
        html += '<hr>'; i++; continue;
      }

      // Table
      if (line.includes('|') && i + 1 < lines.length && /^\|?\s*[-:]+[-|\s:]*$/.test(lines[i + 1])) {
        const headerCells = line.split('|').map(c => c.trim()).filter(c => c !== '');
        const alignLine = lines[i + 1];
        const aligns = alignLine.split('|').map(c => c.trim()).filter(c => c !== '').map(c => {
          if (c.startsWith(':') && c.endsWith(':')) return 'center';
          if (c.endsWith(':')) return 'right';
          return 'left';
        });
        let table = '<table><thead><tr>';
        headerCells.forEach((c, j) => { table += `<th style="text-align:${aligns[j] || 'left'}">${parseInline(c)}</th>`; });
        table += '</tr></thead><tbody>';
        i += 2;
        while (i < lines.length && lines[i].includes('|')) {
          const cells = lines[i].split('|').map(c => c.trim()).filter(c => c !== '');
          table += '<tr>';
          cells.forEach((c, j) => { table += `<td style="text-align:${aligns[j] || 'left'}">${parseInline(c)}</td>`; });
          table += '</tr>';
          i++;
        }
        table += '</tbody></table>';
        html += table; continue;
      }

      // Blockquote
      if (line.match(/^>\s?/)) {
        const bqLines = [];
        while (i < lines.length && (lines[i].match(/^>\s?/) || (lines[i].trim() !== '' && !lines[i].match(/^[#\-*|]/)))) {
          bqLines.push(lines[i].replace(/^>\s?/, ''));
          i++;
        }
        html += `<blockquote>${parseMarkdown(bqLines.join('\n'))}</blockquote>`;
        continue;
      }

      // Unordered list
      if (/^\s*([-*+])\s/.test(line)) {
        html += parseList(lines, i, 'ul');
        while (i < lines.length && (/^\s*([-*+])\s/.test(lines[i]) || (lines[i].trim() !== '' && /^\s{2,}/.test(lines[i])))) i++;
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s/.test(line)) {
        html += parseList(lines, i, 'ol');
        while (i < lines.length && (/^\s*\d+\.\s/.test(lines[i]) || (lines[i].trim() !== '' && /^\s{2,}/.test(lines[i])))) i++;
        continue;
      }

      // HTML passthrough
      if (/^<([a-zA-Z][\w-]*)[\s>]/.test(line.trim())) {
        const htmlLines = [line];
        i++;
        while (i < lines.length && lines[i].trim() !== '') { htmlLines.push(lines[i]); i++; }
        html += htmlLines.join('\n');
        continue;
      }

      // Paragraph
      const paraLines = [line];
      i++;
      while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+\.\s|[-*_]{3,}|\||\$\$)/.test(lines[i])) {
        paraLines.push(lines[i]); i++;
      }
      html += `<p>${parseInline(paraLines.join('\n'))}</p>`;
    }
    return html;
  }

  function parseList(lines, start, tag) {
    const itemRe = tag === 'ul' ? /^\s*([-*+])\s(.*)/ : /^\s*\d+\.\s(.*)/;
    let html = `<${tag}>`;
    let i = start;
    while (i < lines.length) {
      const m = lines[i].match(itemRe);
      if (!m) break;
      const content = tag === 'ul' ? m[2] : m[1];
      html += `<li>${parseInline(content)}</li>`;
      i++;
    }
    html += `</${tag}>`;
    return html;
  }

  // ════════════════════════════════════════════
  //  Notebook Viewer
  // ════════════════════════════════════════════

  class NotebookViewer {
    constructor() {
      this.notebook = null;
      this.fileName = '';
      this.showLineNumbers = false;
      this.editingCells = new Map();
      this.container = document.getElementById('notebook-container');
      this.dropzone = document.getElementById('dropzone');
      this.fileInput = document.getElementById('file-input');
      this.themeSelect = document.getElementById('theme-select');
      this.btnOpen = document.getElementById('btn-open');
      this.btnDownload = document.getElementById('btn-download');
      this.btnLineNums = document.getElementById('btn-line-nums');
      this.titleEl = document.getElementById('toolbar-title');
      this.setupEvents();
      this.loadTheme();
      this.loadLineNumsPref();
      this.checkAutoload();
    }

    setupEvents() {
      this.fileInput.addEventListener('change', e => {
        if (e.target.files[0]) this.loadFile(e.target.files[0]);
      });

      this.btnOpen.addEventListener('click', () => this.fileInput.click());
      document.getElementById('dropzone-btn').addEventListener('click', () => this.fileInput.click());

      this.dropzone.addEventListener('dragover', e => { e.preventDefault(); this.dropzone.classList.add('drag-over'); });
      this.dropzone.addEventListener('dragleave', () => this.dropzone.classList.remove('drag-over'));
      this.dropzone.addEventListener('drop', e => {
        e.preventDefault();
        this.dropzone.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.ipynb')) this.loadFile(file);
      });
      this.dropzone.addEventListener('click', e => {
        if (e.target === this.dropzone || e.target.classList.contains('dropzone-title') || e.target.classList.contains('dropzone-text'))
          this.fileInput.click();
      });

      this.themeSelect.addEventListener('change', () => this.setTheme(this.themeSelect.value));
      this.btnDownload.addEventListener('click', () => this.downloadNotebook());
      this.btnLineNums.addEventListener('click', () => this.toggleLineNumbers());
    }

    getSystemDefault() {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'ayu' : 'github-theme';
    }

    loadTheme() {
      try {
        browser.storage.local.get('nbviewer-theme').then(data => {
          const t = data['nbviewer-theme'] || this.getSystemDefault();
          this.setTheme(t, true);
        });
      } catch {
        const t = localStorage.getItem('nbviewer-theme') || this.getSystemDefault();
        this.setTheme(t, true);
      }
    }

    setTheme(theme, init) {
      document.documentElement.setAttribute('data-theme', theme);
      this.themeSelect.value = theme;
      if (!init) {
        try { browser.storage.local.set({ 'nbviewer-theme': theme }); } catch { /* noop */ }
        localStorage.setItem('nbviewer-theme', theme);
      }
    }

    loadLineNumsPref() {
      try {
        browser.storage.local.get('nbviewer-linenums').then(data => {
          if (data['nbviewer-linenums']) this.setLineNumbers(true, true);
        });
      } catch {
        if (localStorage.getItem('nbviewer-linenums') === '1') this.setLineNumbers(true, true);
      }
    }

    toggleLineNumbers() {
      this.setLineNumbers(!this.showLineNumbers);
    }

    setLineNumbers(on, init) {
      this.showLineNumbers = on;
      this.btnLineNums.classList.toggle('active', on);
      this.container.querySelectorAll('.code-source').forEach(el => {
        el.classList.toggle('with-line-nums', on);
      });
      if (!init) {
        try { browser.storage.local.set({ 'nbviewer-linenums': on }); } catch { /* noop */ }
        localStorage.setItem('nbviewer-linenums', on ? '1' : '0');
      }
    }

    checkAutoload() {
      if (!new URLSearchParams(location.search).has('autoload')) return;
      try {
        browser.storage.local.get(['nbviewer-autoload', 'nbviewer-autoload-name']).then(data => {
          const raw = data['nbviewer-autoload'];
          if (!raw) return;
          try {
            this.notebook = JSON.parse(raw);
            this.fileName = data['nbviewer-autoload-name'] || 'notebook.ipynb';
            this.render();
            browser.storage.local.remove(['nbviewer-autoload', 'nbviewer-autoload-name']);
          } catch { /* noop */ }
        });
      } catch { /* noop */ }
    }

    loadFile(file) {
      this.fileName = file.name;
      const reader = new FileReader();
      reader.onload = e => {
        try {
          this.notebook = JSON.parse(e.target.result);
          this.render();
        } catch (err) {
          alert('Failed to parse notebook: ' + err.message);
        }
      };
      reader.readAsText(file);
    }

    render() {
      if (!this.notebook) return;
      this.dropzone.classList.add('hidden');
      this.container.classList.remove('hidden');
      this.btnDownload.classList.remove('hidden');
      this.titleEl.textContent = this.fileName || 'JupyLens';
      document.title = this.fileName || 'JupyLens';

      const nb = this.notebook;
      const lang = nb.metadata?.kernelspec?.language || nb.metadata?.language_info?.name || 'python';
      let html = this.renderMeta(nb, lang);

      const cells = nb.cells || [];
      cells.forEach((cell, idx) => {
        html += this.renderCell(cell, idx, lang);
      });

      safeSetHTML(this.container, html);
      this.editingCells.clear();
      this.bindCellActions();
    }

    renderMeta(nb, lang) {
      const kernel = nb.metadata?.kernelspec?.display_name || 'Unknown';
      const nbf = `${nb.nbformat || '?'}.${nb.nbformat_minor || '?'}`;
      const count = (nb.cells || []).length;
      return `<div class="notebook-meta">
        <div class="notebook-meta-item"><strong>Kernel:</strong> ${escapeHtml(kernel)}</div>
        <div class="notebook-meta-item"><strong>Language:</strong> ${escapeHtml(lang)}</div>
        <div class="notebook-meta-item"><strong>Format:</strong> v${escapeHtml(nbf)}</div>
        <div class="notebook-meta-item"><strong>Cells:</strong> ${count}</div>
      </div>`;
    }

    renderCell(cell, idx, lang) {
      const type = cell.cell_type || 'code';
      const src = Array.isArray(cell.source) ? cell.source.join('') : (cell.source || '');
      let body = '';

      if (type === 'markdown') {
        body = `<div class="cell-body markdown-body" data-cell="${idx}">${parseMarkdown(src)}</div>`;
      } else if (type === 'code') {
        const execCount = cell.execution_count != null ? cell.execution_count : ' ';
        const codeLines = src.split('\n');
        const gutterHtml = codeLines.map((_, n) => `<span>${n + 1}</span>`).join('');
        const lnCls = this.showLineNumbers ? ' with-line-nums' : '';
        body = `<div class="code-source${lnCls}" data-cell="${idx}">
          <div class="code-lines-wrap"><div class="line-gutter">${gutterHtml}</div><pre>${highlightCode(src, lang)}</pre></div>
        </div>`;
        const outputs = this.renderOutputs(cell.outputs || [], execCount);
        if (outputs) body += `<div class="cell-output">${outputs}</div>`;
      } else {
        body = `<div class="cell-body" data-cell="${idx}"><pre>${escapeHtml(src)}</pre></div>`;
      }

      const execLabel = type === 'code' && cell.execution_count != null
        ? `<span class="exec-count">In [${cell.execution_count}]</span>` : '';

      return `<div class="cell" data-cell-index="${idx}">
        <div class="cell-left-marker ${type}"></div>
        <div class="cell-header">
          <div style="display:flex;align-items:center;gap:8px">
            <span class="cell-type-badge ${type}">${type}</span>
            <span class="cell-number">#${idx + 1}</span>
            ${execLabel}
          </div>
          <div class="cell-actions">
            <button class="cell-action-btn edit-btn" data-cell="${idx}" title="Edit cell">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M11.013 1.427a1.75 1.75 0 012.474 0l1.086 1.086a1.75 1.75 0 010 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 01-.927-.928l.929-3.25a1.75 1.75 0 01.445-.758l8.61-8.61zm1.414 1.06a.25.25 0 00-.354 0L3.463 11.1a.25.25 0 00-.064.108l-.631 2.208 2.208-.63a.25.25 0 00.108-.064l8.61-8.61a.25.25 0 000-.354l-1.086-1.086z"/></svg>
              Edit
            </button>
          </div>
        </div>
        ${body}
      </div>`;
    }

    renderOutputs(outputs, execCount) {
      if (!outputs || outputs.length === 0) return '';
      return outputs.map(out => {
        if (out.output_type === 'stream') {
          const text = Array.isArray(out.text) ? out.text.join('') : (out.text || '');
          const cls = out.name === 'stderr' ? ' stderr' : '';
          return `<div class="output-group">
            <div class="output-text${cls}">${ansiToHtml(text)}</div>
          </div>`;
        }

        if (out.output_type === 'error') {
          const tb = (out.traceback || []).join('\n');
          return `<div class="output-group"><div class="output-error">
            <div class="error-name">${escapeHtml(out.ename || 'Error')}</div>
            <div class="error-value">${escapeHtml(out.evalue || '')}</div>
            <div class="error-traceback">${ansiToHtml(tb)}</div>
          </div></div>`;
        }

        if (out.output_type === 'execute_result' || out.output_type === 'display_data') {
          const data = out.data || {};
          let result = '';

          if (data['image/png']) {
            const b64 = Array.isArray(data['image/png']) ? data['image/png'].join('') : data['image/png'];
            result += `<div class="output-image"><img src="data:image/png;base64,${b64.trim()}" alt="output"></div>`;
          }
          if (data['image/jpeg']) {
            const b64 = Array.isArray(data['image/jpeg']) ? data['image/jpeg'].join('') : data['image/jpeg'];
            result += `<div class="output-image"><img src="data:image/jpeg;base64,${b64.trim()}" alt="output"></div>`;
          }
          if (data['image/svg+xml']) {
            const svg = Array.isArray(data['image/svg+xml']) ? data['image/svg+xml'].join('') : data['image/svg+xml'];
            result += `<div class="output-image">${svg}</div>`;
          }
          if (data['text/html']) {
            const h = Array.isArray(data['text/html']) ? data['text/html'].join('') : data['text/html'];
            result += `<div class="output-html">${h}</div>`;
          }
          if (!result && data['text/plain']) {
            const t = Array.isArray(data['text/plain']) ? data['text/plain'].join('') : data['text/plain'];
            const label = out.output_type === 'execute_result' && execCount != null
              ? `<div class="output-label">Out [${execCount}]</div>` : '';
            result += `<div class="output-group">${label}<div class="output-text">${ansiToHtml(t)}</div></div>`;
          }
          if (data['image/gif']) {
            const b64 = Array.isArray(data['image/gif']) ? data['image/gif'].join('') : data['image/gif'];
            result += `<div class="output-image"><img src="data:image/gif;base64,${b64.trim()}" alt="output"></div>`;
          }
          return result ? `<div class="output-group">${result}</div>` : '';
        }

        return '';
      }).join('');
    }

    bindCellActions() {
      this.container.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => this.startEdit(parseInt(btn.dataset.cell)));
      });
    }

    startEdit(idx) {
      const cell = this.notebook.cells[idx];
      if (!cell) return;
      const src = Array.isArray(cell.source) ? cell.source.join('') : (cell.source || '');
      const cellEl = this.container.querySelector(`.cell[data-cell-index="${idx}"]`);
      if (!cellEl) return;

      const actionsDiv = cellEl.querySelector('.cell-actions');
      safeSetHTML(actionsDiv, `
        <button class="cell-action-btn save-btn" data-cell="${idx}" title="Save changes">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"/></svg>
          Save
        </button>
        <button class="cell-action-btn cancel-btn" data-cell="${idx}" title="Cancel editing">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M3.72 3.72a.75.75 0 011.06 0L8 6.94l3.22-3.22a.75.75 0 111.06 1.06L9.06 8l3.22 3.22a.75.75 0 11-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 01-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 010-1.06z"/></svg>
          Cancel
        </button>`);

      const bodyEl = cellEl.querySelector('.cell-body, .code-source');
      if (!bodyEl) return;
      const originalHtml = bodyEl.innerHTML;
      this.editingCells.set(idx, { originalHtml, originalSource: src });

      const rows = Math.max(5, src.split('\n').length + 2);
      safeSetHTML(bodyEl, `<textarea class="cell-edit-area" data-cell="${idx}" rows="${rows}">${escapeHtml(src)}</textarea>`);
      const textarea = bodyEl.querySelector('textarea');
      textarea.focus();

      textarea.addEventListener('keydown', e => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          textarea.value = textarea.value.substring(0, start) + '    ' + textarea.value.substring(end);
          textarea.selectionStart = textarea.selectionEnd = start + 4;
        }
      });

      actionsDiv.querySelector('.save-btn').addEventListener('click', () => this.saveEdit(idx));
      actionsDiv.querySelector('.cancel-btn').addEventListener('click', () => this.cancelEdit(idx));
    }

    saveEdit(idx) {
      const cellEl = this.container.querySelector(`.cell[data-cell-index="${idx}"]`);
      const textarea = cellEl?.querySelector('.cell-edit-area');
      if (!textarea) return;

      const newSource = textarea.value;
      this.notebook.cells[idx].source = newSource.split('\n').map((l, i, arr) => i < arr.length - 1 ? l + '\n' : l);
      this.editingCells.delete(idx);
      this.render();
    }

    cancelEdit(idx) {
      const data = this.editingCells.get(idx);
      if (!data) return;
      this.editingCells.delete(idx);
      this.render();
    }

    downloadNotebook() {
      if (!this.notebook) return;
      const json = JSON.stringify(this.notebook, null, 1);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = this.fileName || 'notebook.ipynb';
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  // ════════════════════════════════════════════
  //  Init
  // ════════════════════════════════════════════

  document.addEventListener('DOMContentLoaded', () => {
    new NotebookViewer();
  });
})();
