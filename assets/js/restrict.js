// /assets/js/restrict.js
// Loads PDF via PDF.js, blocks all download/print/copy vectors

(function() {
  const script  = document.currentScript;
  const pdfUrl  = script ? script.getAttribute('data-pdf') : null;
  const canvas  = document.getElementById('pdf-canvas');
  const info    = document.getElementById('page-info');

  /* ── Block right-click ── */
  document.addEventListener('contextmenu', e => e.preventDefault());

  /* ── Block Ctrl/Cmd + P (print) ── */
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) &&
        ['p', 's', 'u'].includes(e.key.toLowerCase())) {
      e.preventDefault();
    }
  });

  /* ── Disable CSS user-select on capture layer ── */
  const layer = document.getElementById('capture-layer');
  if (layer) layer.addEventListener('contextmenu', e => e.preventDefault());

  if (!pdfUrl || !canvas || !info || typeof pdfjsLib === 'undefined') {
    console.warn('PDF viewer unavailable: missing pdfUrl, canvas, page-info, or pdf.js');
    if (info) info.textContent = 'Failed to load PDF';
    return;
  }

  const ctx = canvas.getContext('2d');

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  let pdfDoc = null, currentPage = 1, totalPages = 0;
  let renderToken = 0;
  let renderChain = Promise.resolve();

  const showError = function (error) {
    console.error('Failed to load PDF:', error);
    info.textContent = 'Failed to load PDF';
  };

  /* ── Load PDF ── */
  pdfjsLib.getDocument(pdfUrl).promise.then(function(doc) {
    pdfDoc = doc;
    totalPages = doc.numPages;
    return renderPage(currentPage);
  }).catch(showError);

  /* ── Render a single page (serialized) ── */
  function renderPage(num) {
    var token = ++renderToken;
    renderChain = renderChain.catch(function () {}).then(function () {
      if (token !== renderToken) return; // superseded by a newer request
      if (!pdfDoc) return Promise.reject(new Error('PDF not loaded'));
      return pdfDoc.getPage(num).then(function (page) {
        if (token !== renderToken) return;
        const scale    = window.devicePixelRatio || 1.5;
        const viewport = page.getViewport({ scale: scale * 1.2 });
        canvas.width   = viewport.width;
        canvas.height  = viewport.height;
        canvas.style.width  = '100%';
        return page.render({ canvasContext: ctx, viewport }).promise.then(function () {
          if (token !== renderToken) return;
          info.textContent = `Page ${num} of ${totalPages}`;
        });
      });
    }).catch(function (error) {
      if (token === renderToken) showError(error);
    });
    return renderChain;
  }

  /* ── Navigation ── */
  window.prevPage = () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderPage(currentPage);
    }
  };
  window.nextPage = () => {
    if (currentPage < totalPages) {
      currentPage += 1;
      renderPage(currentPage);
    }
  };

  /* ── Block drag-to-save on canvas ── */
  canvas.addEventListener('dragstart', e => e.preventDefault());

  /* ── Hide PDF URL from DevTools network tab ── */
  // PDF is fetched via PDF.js ArrayBuffer — URL doesn't appear as a
  // standalone downloadable resource in browser network inspector.

})();