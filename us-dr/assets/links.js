/* Article cross-printing links + archive connectivity + scan lightbox.
   Preserves the tier-1 "This dispatch also ran in ..." line from links.json
   and progressively connects every article/misc page to:
   - its Newspaper directory page (paper/<slug>-1.html) & jurisdiction
   - its full Era Essay (era/<slug>.html)
   - related cross-era Narratives (narratives.html#<id>)
   - a clean bottom navigation row (Eras, Narratives, Primary Docs, Home)
   - an accessible click-to-zoom lightbox for newspaper scans */
(function () {
  var s = document.querySelector('script[src*="chatrd.js"]');
  if (!s) return;
  var base = s.src.replace(/chatrd\.js(?:\?.*)?$/, '');
  if (!base) return;
  var root = base.replace(/assets\/$/, '');
  var path = location.pathname;
  var artMatch = /\/articles\/([^\/]+)\.html$/.exec(path);
  var miscMatch = /\/misc\/([^\/]+)\.html$/.exec(path);
  if (!artMatch && !miscMatch) return;
  var rid = (artMatch || miscMatch)[1];
  var isMisc = Boolean(miscMatch);

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July',
         'August', 'September', 'October', 'November', 'December'],
    es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
         'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
  };

  var ERA_NARRATIVES = {
    'invasion-occupation-and-independence': [
      ['two-readings', 'Two Readings of the Same Dispatch', 'Dos lecturas del mismo despacho'],
      ['name-in-print', 'The Name They Kept Getting Wrong', 'El nombre que seguían confundiendo']
    ],
    'a-republic-looking-for-recognition': [
      ['samana-bay', 'The Bay Everybody Priced', 'La bahía que todos tasaron'],
      ['name-in-print', 'The Name They Kept Getting Wrong', 'El nombre que seguían confundiendo']
    ],
    'annexation-to-spain-and-the-restoration-war': [
      ['two-readings', 'Two Readings of the Same Dispatch', 'Dos lecturas del mismo despacho']
    ],
    'the-american-annexation-fight': [
      ['samana-bay', 'The Bay Everybody Priced', 'La bahía que todos tasaron'],
      ['name-in-print', 'The Name They Kept Getting Wrong', 'El nombre que seguían confundiendo']
    ],
    'sugar-debt-and-strongmen': [
      ['sugar-and-strongmen', 'The Sugar Frontier, Reciprocity, and Strongmen', 'La frontera azucarera, la reciprocidad y los caudillos'],
      ['debt-to-occupation', 'From Bond to Gunboat to Occupation', 'Del bono a la cañonera y la ocupación']
    ],
    'collapse-and-the-customs-question': [
      ['sugar-and-strongmen', 'The Sugar Frontier, Reciprocity, and Strongmen', 'La frontera azucarera, la reciprocidad y los caudillos'],
      ['debt-to-occupation', 'From Bond to Gunboat to Occupation', 'Del bono a la cañonera y la ocupación']
    ],
    'the-customs-receivership': [
      ['debt-to-occupation', 'From Bond to Gunboat to Occupation', 'Del bono a la cañonera y la ocupación']
    ],
    'the-american-occupation': [
      ['debt-to-occupation', 'From Bond to Gunboat to Occupation', 'Del bono a la cañonera y la ocupación'],
      ['two-readings', 'Two Readings of the Same Dispatch', 'Dos lecturas del mismo despacho'],
      ['constabulary-shadow', "The Constabulary's Shadow", 'La sombra de la guardia']
    ],
    'trujillo-era': [
      ['constabulary-shadow', "The Constabulary's Shadow", 'La sombra de la guardia'],
      ['storms-and-relief', 'Storms, Earthquakes, and the Politics of Relief', 'Tormentas, terremotos y la política del socorro']
    ],
    'after-the-tyrant-transition-and-the-bosch-government': [
      ['constabulary-shadow', "The Constabulary's Shadow", 'La sombra de la guardia'],
      ['wire-and-reprints', 'How the Wire Carried the Island', 'Cómo viajaba la noticia']
    ]
  };

  function norm(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function fmtDate(iso, lang) {
    var p = iso.split('-');
    var y = p[0], mo = parseInt(p[1], 10), d = parseInt(p[2], 10);
    if (lang === 'en') return MONTHS.en[mo - 1] + ' ' + d + ', ' + y;
    return d + ' de ' + MONTHS.es[mo - 1] + ' de ' + y;
  }

  function pair(en, es) {
    var wrap = document.createDocumentFragment();
    var se = document.createElement('span');
    se.className = 'l-en';
    se.lang = 'en';
    se.textContent = en;
    var ss = document.createElement('span');
    ss.className = 'l-es';
    ss.lang = 'es';
    ss.textContent = es;
    wrap.appendChild(se);
    wrap.appendChild(ss);
    return wrap;
  }

  function makeLink(href, en, es, cls) {
    var a = document.createElement('a');
    a.href = href;
    if (cls) a.className = cls;
    a.appendChild(pair(en, es));
    return a;
  }

  /* 1. Tier-1 sibling reprintings ("This dispatch also ran in ...") */
  var fact = document.querySelector('article.page .plt-factline');
  if (artMatch && fact && !document.querySelector('.plt-alsoran')) {
    fetch(base + 'links.json?v=1')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        var sibs = data[rid];
        if (!sibs || !sibs.length) return;
        var p = document.createElement('p');
        p.className = 'plt-alsoran';
        ['en', 'es'].forEach(function (lang) {
          var el = document.createElement('span');
          el.className = 'l-' + lang;
          el.lang = lang;
          el.appendChild(document.createTextNode(lang === 'en' ? 'This dispatch also ran in ' : 'Este despacho también se publicó en '));
          sibs.forEach(function (sib, i) {
            if (i > 0) el.appendChild(document.createTextNode(' \u00b7 '));
            var a = document.createElement('a');
            a.href = root + 'articles/' + sib[2] + '.html';
            a.textContent = sib[0] + ', ' + fmtDate(sib[1], lang);
            el.appendChild(a);
          });
          p.appendChild(el);
        });
        fact.parentNode.insertBefore(p, fact.nextSibling);
      })
      .catch(function () {});
  }

  /* 2. Cross-archive connection line (.plt-xlinks) in pure typographic register */
  var eraSlug = '';
  var series = document.querySelector('.plt-series');
  if (series) {
    var em = /chapter\/([^\/]+)-\d+\.html/.exec(series.getAttribute('href') || '');
    if (em) eraSlug = em[1];
  }

  var pubMeta = document.querySelector('meta[name="DC.publisher"]');
  var pubName = pubMeta ? (pubMeta.getAttribute('content') || '').trim() : '';

  var filedPaper = null;
  var filedState = null;

  function renderXlinks() {
    var anchor = document.querySelector('.plt-alsoran') || document.querySelector('.plt-metaline') || fact || series;
    if (!anchor || !anchor.parentNode) return;
    var bar = document.querySelector('.plt-xlinks');
    if (!bar) {
      bar = document.createElement('p');
      bar.className = 'plt-xlinks';
      anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    }
    bar.textContent = '';

    var parts = [];
    if (filedPaper) {
      var pf = document.createDocumentFragment();
      var pa = document.createElement('a');
      pa.href = root + 'paper/' + filedPaper[0] + '-1.html';
      pa.textContent = filedPaper[1];
      pf.appendChild(pa);
      if (filedState) {
        pf.appendChild(document.createTextNode(' ('));
        var sa = document.createElement('a');
        sa.href = root + 'papers.html#' + filedState[0];
        sa.appendChild(pair(filedState[1], filedState[2]));
        pf.appendChild(sa);
        pf.appendChild(document.createTextNode(')'));
      }
      parts.push(pf);
    }
    if (eraSlug) {
      var ef = document.createDocumentFragment();
      ef.appendChild(pair('Era essay: ', 'Ensayo de la era: '));
      ef.appendChild(makeLink(root + 'era/' + eraSlug + '.html', 'Read essay', 'Leer ensayo'));
      parts.push(ef);

      var narrs = ERA_NARRATIVES[eraSlug] || [];
      if (narrs.length) {
        var nf = document.createDocumentFragment();
        nf.appendChild(pair('Narrative: ', 'Narrativa: '));
        nf.appendChild(makeLink(root + 'narrative/' + narrs[0][0] + '.html', narrs[0][1], narrs[0][2]));
        parts.push(nf);
      }
    }
    if (isMisc) {
      var mf = document.createDocumentFragment();
      mf.appendChild(makeLink(root + 'misc.html', 'All primary documents', 'Todos los documentos primarios'));
      parts.push(mf);
      var nf2 = document.createDocumentFragment();
      nf2.appendChild(makeLink(root + 'narratives.html', 'Narratives index', 'Indice de narrativas'));
      parts.push(nf2);
    }
    if (!parts.length) return;
    var lbl = document.createElement('span');
    lbl.className = 'plt-xlinks-label';
    lbl.appendChild(pair('Filed under: ', 'Archivado en: '));
    bar.appendChild(lbl);
    parts.forEach(function (frag, i) {
      if (i > 0) bar.appendChild(document.createTextNode(' \u00b7 '));
      bar.appendChild(frag);
    });
  }

  if (eraSlug || isMisc) renderXlinks();

  if (pubName) {
    fetch(base + 'paper-meta.json?v=1')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (pm) {
        if (!pm || !pm.p || !pm.s) return;
        var want = norm(pubName);
        for (var i = 0; i < pm.p.length; i++) {
          if (norm(pm.p[i][1]) === want) {
            filedPaper = pm.p[i];
            filedState = pm.s[filedPaper[3]] || null;
            break;
          }
        }
        if (filedPaper) renderXlinks();
      })
      .catch(function () {});
  }

  /* 3. Upgrade bottom close bar with sitewide destinations */
  var close = document.querySelector('.plt-close p');
  if (close && !close.dataset.enhanced) {
    close.dataset.enhanced = '1';
    close.textContent = '';
    var items = [
      [root + 'eras.html', 'Eras', 'Eras'],
      [root + 'narratives.html', 'Narratives', 'Narrativas'],
      [root + 'papers.html', 'Newspapers', 'Periódicos'],
      [root + 'topics.html', 'Topics', 'Temas'],
      [root + 'index.html', 'Home', 'Inicio']
    ];
    if (isMisc) items.splice(2, 0, [root + 'misc.html', 'Primary Documents', 'Documentos primarios']);
    items.forEach(function (it, idx) {
      if (idx > 0) close.appendChild(document.createTextNode(' \u00b7 '));
      close.appendChild(makeLink(it[0], it[1], it[2]));
    });
  }

  /* 4. Zero-dependency click-to-zoom lightbox on newspaper scan plates */
  var plateImg = document.querySelector('.plt-plate img.plt-crop');
  var fullLink = document.querySelector('.plt-plate a.plt-fullpage');
  var capline = document.querySelector('.plt-plate .plt-capline');
  if (plateImg && fullLink && capline && typeof HTMLDialogElement !== 'undefined') {
    var capActs = document.createElement('span');
    capActs.className = 'plt-cap-actions';
    var zoomBtn = document.createElement('button');
    zoomBtn.type = 'button';
    zoomBtn.className = 'plt-zoom-hint';
    zoomBtn.appendChild(pair('Inspect scan', 'Ampliar lámina'));
    var sep = document.createElement('span');
    sep.setAttribute('aria-hidden', 'true');
    sep.style.color = 'var(--line-strong)';
    sep.textContent = '\u00b7';
    capline.insertBefore(capActs, fullLink);
    capActs.appendChild(zoomBtn);
    capActs.appendChild(sep);
    capActs.appendChild(fullLink);

    function openLightbox(e) {
      if (e) e.preventDefault();
      var fullSrc = fullLink.getAttribute('href');
      var locA = document.querySelector('.plt-srcline a');
      var h1 = document.querySelector('.plt-h1');
      var titleText = h1 ? (h1.querySelector('.l-' + (document.body.dataset.lang === 'en' ? 'en' : 'es')) || h1).textContent.trim() : '';

      var dlg = document.createElement('dialog');
      dlg.className = 'plt-lightbox';
      dlg.setAttribute('aria-label', titleText || 'Newspaper scan');

      var top = document.createElement('div');
      top.className = 'plt-lb-bar';
      var ttl = document.createElement('div');
      ttl.className = 'plt-lb-title';
      ttl.textContent = titleText || pubName;
      var acts = document.createElement('div');
      acts.className = 'plt-lb-actions';

      var toggleZoom = document.createElement('button');
      toggleZoom.type = 'button';
      toggleZoom.className = 'plt-lb-btn';
      var isEn = document.body.dataset.lang === 'en';
      toggleZoom.textContent = isEn ? 'Zoom 2x' : 'Zoom 2x';

      if (locA) {
        var origA = document.createElement('a');
        origA.className = 'plt-lb-link';
        origA.href = locA.getAttribute('href');
        origA.target = '_blank';
        origA.rel = 'noopener';
        origA.textContent = isEn ? 'Library of Congress' : 'Original';
        acts.appendChild(origA);
      }

      var closeLb = document.createElement('button');
      closeLb.type = 'button';
      closeLb.className = 'plt-lb-btn';
      closeLb.setAttribute('aria-label', isEn ? 'Close scan viewer' : 'Cerrar visor');
      closeLb.textContent = '\u00d7';

      acts.appendChild(toggleZoom);
      acts.appendChild(closeLb);
      top.appendChild(ttl);
      top.appendChild(acts);

      var stage = document.createElement('div');
      stage.className = 'plt-lb-stage';
      var img = document.createElement('img');
      img.src = fullSrc;
      img.alt = plateImg.alt || '';
      stage.appendChild(img);

      function flipZoom() {
        var z = stage.classList.toggle('is-zoomed');
        toggleZoom.textContent = z ? (isEn ? 'Fit' : 'Ajustar') : 'Zoom 2x';
      }
      toggleZoom.addEventListener('click', flipZoom);
      stage.addEventListener('click', function (ev) {
        if (ev.target === img) flipZoom();
        else dlg.close();
      });
      closeLb.addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('close', function () { dlg.remove(); });

      dlg.appendChild(top);
      dlg.appendChild(stage);
      document.body.appendChild(dlg);
      dlg.showModal();
      closeLb.focus();
    }

    plateImg.addEventListener('click', openLightbox);
    zoomBtn.addEventListener('click', openLightbox);
  }
})();
