/* DermaSafe prototype — v3 screens (Serenity-inspired, photo-led, less text).
   Overrides the main check flow; keeps ids, titles and groups from flow.js. */
function re(id, def) { var o = SCREENS[id] || {}; SCREENS[id] = Object.assign({ title: o.title, group: o.group, base: o.base, tab: o.tab }, def); if (ORDER.indexOf(id) < 0) ORDER.push(id); }
var LEAFI = '<svg viewBox="0 0 120 200" aria-hidden="true"><path d="M60 196C60 120 52 60 30 8" fill="none" stroke="#56703F" stroke-width="2"/>' + [[56, 160, -40, '#6F8A4A'], [56, 130, 38, '#88A25E'], [52, 100, -45, '#5E7A3E'], [48, 74, 32, '#9CB173'], [42, 50, -50, '#6F8A4A']].map(function (l) { return '<path d="M0 0C14-7 38-6 54 0C38 6 14 7 0 0Z" fill="' + l[3] + '" transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ')"/>'; }).join('') + '</svg>';
var CONCERNS = [['Itching', 'cn-itch'], ['Redness', 'cn-red'], ['Acne', 'cn-acne'], ['Dryness', 'cn-dry'], ['Dark spots', 'cn-spots'], ['Sensitivity', 'cn-sens']];
function cimg(name) { for (var i = 0; i < CONCERNS.length; i++) if (CONCERNS[i][0] === name) return CONCERNS[i][1]; return 'cn-sens'; }

/* ================= ONBOARDING / LOGIN ================= */
S.ob = 0;
re('login', { bleed: false, render: function () {
  var n = S.ob;
  var slides = [
    `<div class="ob-s ob-splash"><span class="mark">${ic('leaf', 28)}</span><h1>DermaSafe</h1><p>Check · Understand · Choose</p>
      <div class="ob-ph"><img src="img/ob-jar.webp" alt="A cream jar on stacked stone plinths with a twig"><span class="ob-tag">${'<i>' + ic('shield', 14) + '</i>'}Derm-reviewed rules</span></div></div>`,
    `<div class="ob-s"><span class="k">Step 1 · Scan</span><h1>Know what touches your skin.</h1><p>Scan any label. We read every ingredient.</p>
      <div class="ob-ph"><img src="img/ob-woman.webp" alt="A woman in a towel applying face cream"><span class="ob-tag"><i>${ic('scan', 14)}</i>12 ingredients read</span><span class="ob-tag r"><i>${ic('alert', 14)}</i>Fragrance found</span></div></div>`,
    `<div class="ob-s"><span class="k">Step 2 · Match</span><h1>Checked against <em style="font-style:italic">you.</em></h1><p>Your allergies, your routine, one clear answer.</p>
      <div class="ob-ph"><img src="img/ob-serum.webp" alt="An amber serum bottle with a dropper on sand"><span class="ob-tag"><i>${ic('check', 14)}</i>Fit score 86 · Safe for you</span></div></div>`
  ];
  return `<div class="ob">${n > 0 ? '<button class="ob-skip" data-act="obGo:2">Skip</button>' : ''}
    <div class="ob-track" style="transform:translateX(${-n * 100}%)">${slides.join('')}</div>
    <div class="ob-ft"><div class="ob-dots" role="img" aria-label="Slide ${n + 1} of 3">${[0, 1, 2].map(function (i) { return '<i class="' + (i === n ? 'on' : '') + '"></i>'; }).join('')}</div>
      ${n < 2 ? btn(n === 0 ? 'Get started' : 'Next', 'data-act="obGo:' + (n + 1) + '"', 'p', null) : btn('Create my skin profile', 'data-go="consent"')}
      <button class="linkb" data-act="sheet:signin">I already have an account</button></div>
  </div>`;
}});
ACTS.obGo = function (n) { S.ob = +n; render(false); };
(function () {
  var x0 = null;
  document.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('.ob-track')) x0 = e.clientX; });
  document.addEventListener('pointerup', function (e) {
    if (x0 === null) return; var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) < 40 || cur() !== 'login') return;
    S.ob = Math.max(0, Math.min(2, S.ob + (dx < 0 ? 1 : -1))); render(false);
  });
})();

/* ================= HOME ================= */
re('home', { render: function () {
  var F = S.focus || { scent: 1 };
  var FOC = [['scent', 'No scent', 'cn-sens'], ['calm', 'Calm', 'cn-red'], ['hydrate', 'Hydrate', 'cn-dry'], ['clear', 'Clear', 'cn-acne'], ['even', 'Even tone', 'cn-spots']];
  var CARDS = [['nt-sq', 0, 'Face Recovery Cream', 58, 'warn', 'redflags'], ['alt-barrier', 0, 'Barrier Cream', 86, 'ok', 'solution'], ['alt-spf', 0, 'Daily SPF 50', '?', 'unk', 'missing']];
  var appt = S.booked ? `<button class="tip" data-go="appointments"><span class="ic2">${ic('video', 20)}</span><span style="flex:1"><b>${DOCS[S.doc].name}</b><span>${S.day} Oct · ${S.slot}</span></span>${ic('right', 18)}</button>` : '';
  return `<div class="hm">
    <div class="hm-top"><button class="ib" data-tab="profile" aria-label="Menu">${ic('grid', 22)}</button><button class="ib bel" data-go="notifications" aria-label="Notifications, 2 new">${ic('bell', 22)}</button></div>
    <div><p class="hm-hi">Hello, <b>Sarah</b> 👋</p><h1>Check before<br>you apply.</h1></div>
    <button class="srch" data-act="startCheck">${ic('search', 19)}<span>Search a product…</span><i>${ic('scan', 18)}</i></button>
    <button class="promo" data-act="startCheck"><span class="tx"><small>Your skin profile</small><h3>3 allergens<br>on watch</h3><span class="go">Scan now ${ic('right', 14)}</span></span><span class="ph"><img src="img/hm-woman.webp" alt=""></span><span class="lf">${LEAFI}</span></button>
    <div class="sec"><h2>Your focus</h2><button data-go="safety">Edit ${ic('right', 14)}</button></div>
    <div class="fc" role="group" aria-label="Your focus">${FOC.map(function (c) { return '<button aria-pressed="' + !!F[c[0]] + '" data-act="focus:' + c[0] + '"><span class="av"><img src="img/' + c[2] + '.webp" alt=""></span>' + c[1] + '</button>'; }).join('')}</div>
    ${appt}
    <div class="sec"><h2>Recent checks</h2><button data-tab="history">See all ${ic('right', 14)}</button></div>
    <div class="rc">${CARDS.map(function (c, i) { return '<button data-go="' + c[5] + '" style="animation-delay:' + (.08 * i) + 's"><span class="im"><img ' + (c[1] ? 'class="ct" ' : '') + 'src="img/' + c[0] + '.webp" alt=""></span><b>' + c[2] + '</b><span class="sc"><em class="sco-' + c[4] + '">' + c[3] + '</em><span>' + ic('right', 14) + '</span></span></button>'; }).join('')}</div>
    <button class="tip" data-go="conflict"><span class="ic2">${ic('layers', 20)}</span><span style="flex:1"><b>Check your whole shelf</b><span>Find clashes before they happen</span></span>${ic('right', 18)}</button>
  </div>`;
}});

/* ================= CONCERN ================= */
re('concern', { render: function () {
  var picked = CONCERNS.filter(function (c) { return S.chips[c[0]]; }).map(function (c) { return c[0]; });
  return `${hdr({ step: 2 })}<div class="pad" style="gap:14px;padding-bottom:8px">
    <h1 class="t1">What’s bothering your skin?</h1>
    <div class="ct-grid" role="group" aria-label="Pick what fits">${CONCERNS.map(function (c, i) { var on = !!S.chips[c[0]]; return '<button class="ctile" aria-pressed="' + on + '" data-act="chip:' + c[0] + '" style="animation-delay:' + (i * .05) + 's"><img src="img/' + c[1] + '.webp" alt=""><i>' + (on ? ic('check', 14) : '') + '</i><span>' + c[0] + '</span></button>'; }).join('')}</div>
    <label class="note"><input data-bind="concern" value="${S.concern.replace(/"/g, '&quot;')}" aria-label="Add a note"><button type="button" aria-label="Speak instead" data-act="toast:${encodeURIComponent('Listening… (voice demo)')}">${ic('mic', 18)}</button></label>
    <span class="ai-line"><i>${ic('sparkle', 12)}</i>${picked.length ? 'Reads as <b>' + (S.chips.Sensitivity || S.chips.Itching ? 'sensitivity' : picked[0].toLowerCase()) + '</b> · not a diagnosis' : 'Pick one or more'}</span>
  </div><div class="stick">${btn('Continue' + (picked.length ? ' · ' + picked.length : ''), 'data-go="concernAI"')}</div>`;
}});

re('concernAI', { render: function () {
  var picked = CONCERNS.filter(function (c) { return S.chips[c[0]]; });
  return `${hdr({ step: 2 })}<div class="pad">
    <div class="mini">${picked.map(function (c) { return '<img src="img/' + c[1] + '.webp" alt="' + c[0] + '">'; }).join('')}</div>
    <h1 class="t1">Here’s what we understood.</h1>
    <div class="card lk"><span style="align-self:flex-start">${src("ai")}</span>
      ${[['Skin sensitivity', 'Most likely', 82], ['Reaction to one ingredient', 'Possible', 48], ['Something else', 'Less likely', 14]].map(function (r) { return '<div class="lk-r"><b>' + r[0] + '</b><em>' + r[1] + '</em><span class="bar"><i style="--w:' + r[2] + '%"></i></span></div>'; }).join('')}
    </div>
    <div class="row" style="gap:10px;background:var(--crit-bg);color:var(--crit);border-radius:16px;padding:12px 14px">${ic('alert', 18)}<span class="small"><b>Swelling or breathing trouble?</b> Get help now.</span></div>
    ${btn('Looks right · add product', 'data-go="add"')}
    ${btn('Edit', 'data-back', 't')}
  </div>`;
}});

/* ================= SCAN ================= */
re('add', { bleed: true, sb: 'light', render: function () {
  var m = S.addMode;
  var c = 'border-width:';
  return `<div class="scn"><img class="cam2 bl" src="img/nt-cambg.webp" alt=""><span class="vig"></span><img class="nt-scanjar" src="img/nt-jar.webp" alt="">
    <div class="top"><button class="gl" data-back aria-label="Back">${ic('left', 20)}</button><span>Scan product</span><button class="gl" aria-label="Flash" data-act="toast:${encodeURIComponent('Flash on')}">${ic('sparkle', 18)}</button></div>
    <div class="fr" aria-hidden="true"><span class="c" style="top:0;left:0;${c}4px 0 0 4px;border-radius:18px 0 0 0"></span><span class="c" style="top:0;right:0;${c}4px 4px 0 0;border-radius:0 18px 0 0"></span><span class="c" style="bottom:0;left:0;${c}0 0 4px 4px;border-radius:0 0 0 18px"></span><span class="c" style="bottom:0;right:0;${c}0 4px 4px 0;border-radius:0 0 18px 0"></span><span class="laser2"></span></div>
    <span class="det"><i>${ic('check', 13)}</i>${m === 'photo' ? 'Label text found' : m === 'search' ? '1 match' : 'Northen · found'}</span>
    <div class="bot">
      <div class="modes" role="group" aria-label="How to add">${[['barcode', 'Barcode', 'scan'], ['photo', 'Label', 'camera'], ['search', 'Search', 'search']].map(function (o) { return '<button aria-pressed="' + (m === o[0]) + '" data-act="set:addMode:' + o[0] + '">' + ic(o[2], 15) + o[1] + '</button>'; }).join('')}</div>
      <button class="shut" data-go="found" aria-label="Use this product"><i>${ic('check', 26)}</i></button>
      <button class="linkb" style="color:#fff;font-size:13px" data-go="notfound">Not listed? Add manually</button>
    </div></div>`;
}});

/* ================= PRODUCT FOUND ================= */
re('found', { bleed: true, render: function () {
  return `<div class="nt">
    <div class="nt-top"><button data-back aria-label="Back">${ic('left', 20)}</button><span>Product detail</span><button class="${S.fav ? 'on' : ''}" data-act="fav" aria-label="Save">${ic('heart', 18)}</button></div>
    <div class="nt-ph" role="img" aria-label="${PRODUCT.brand} ${PRODUCT.name} jar on moss"><img src="img/nt-jar.webp" alt="">
      <button class="hs" style="left:13%;top:44%" data-act="toast:${encodeURIComponent('Fragrance (Parfum) is in this formula')}" aria-label="Fragrance hotspot"><i></i></button>
      <button class="hs" style="right:12%;top:66%;animation-delay:.8s" data-act="toast:${encodeURIComponent('Lactic acid: clashes with your retinol')}" aria-label="Acid hotspot"><i></i></button></div>
    <div class="nt-card">
      <h1>${PRODUCT.name}</h1><span class="sz">${PRODUCT.size}</span>
      <div class="stp"><button data-go="ingredients" aria-label="12 ingredients">12</button><span>ingredients<br><b>3 to review</b></span><button class="hl" data-go="redflags" aria-label="3 to review">3</button></div>
      <span class="ls">Label source</span><b class="big">Verified</b>
      <div class="swipe nt-sw" data-to="analyzing"><button class="knob" aria-label="Swipe or tap to analyze" data-go="analyzing">${ic('scan', 20)}</button><span class="lbl">Swipe to analyze <i>››</i></span><span class="end">${ic('sparkle', 18)}</span></div>
      <button class="ln" data-act="sheet:verify">What does “verified” mean?</button>
    </div>
  </div>`;
}});
(function () {
  var drag = null;
  document.addEventListener('pointerdown', function (e) {
    var k = e.target.closest && e.target.closest('.swipe3 .knob'); if (!k) return;
    var bar = k.parentNode; drag = { k: k, bar: bar, x0: e.clientX, max: bar.clientWidth - k.offsetWidth - 12, moved: false };
    k.setPointerCapture(e.pointerId); e.preventDefault();
  });
  document.addEventListener('pointermove', function (e) {
    if (!drag) return; var dx = Math.max(0, Math.min(drag.max, e.clientX - drag.x0)); if (dx > 4) drag.moved = true;
    drag.k.style.transform = 'translateX(' + dx + 'px)'; drag.bar.style.setProperty('--p', dx / drag.max);
  });
  document.addEventListener('pointerup', function () {
    if (!drag) return; var d = drag; drag = null; if (!d.moved) return;
    var p = parseFloat(d.bar.style.getPropertyValue('--p') || 0);
    if (p > .7) { d.k.style.transform = 'translateX(' + d.max + 'px)'; setTimeout(function () { go(d.bar.getAttribute('data-to')); }, 180); }
    else { d.k.style.transition = 'transform .3s'; d.k.style.transform = ''; d.bar.style.setProperty('--p', 0); setTimeout(function () { d.k.style.transition = ''; }, 320); }
  });
  document.addEventListener('click', function (e) { var k = e.target.closest && e.target.closest('.swipe3 .knob'); if (k && k.style.transform && k.style.transform !== 'translateX(0px)') e.stopPropagation(); }, true);
})();

/* ================= ANALYZING ================= */
re('analyzing', { render: function () {
  var n = S.analyzing, done = n >= 4;
  var st = [['Read', 'file'], ['Match', 'user'], ['Clash', 'layers'], ['Confidence', 'shield']];
  return `${hdr({ step: 3 })}<div class="an">
    <div class="an-orb ${done ? 'done' : ''}" aria-hidden="true"><span class="rg c"></span><span class="rg"></span><span class="rg b"></span><img class="ph" src="img/nt-sq.webp" alt="">
      <span class="dot" style="left:18%;top:30%"></span><span class="dot" style="right:14%;top:44%;animation-delay:.5s"></span><span class="dot" style="left:30%;bottom:12%;animation-delay:1s"></span></div>
    <div><h1>${done ? 'All checked.' : 'Checking for you…'}</h1><p class="lead" style="margin-top:6px">${PRODUCT.name} · 12 ingredients</p></div>
    <div class="an-st" aria-live="polite">${st.map(function (s, i) { var c = i < n ? 'done' : i === n ? 'now' : ''; return '<div class="' + c + '"><i>' + (c === 'done' ? ic('check', 18) : c === 'now' ? '<span class="spin"></span>' : ic(s[1], 18)) + '</i>' + s[0] + '</div>'; }).join('')}</div>
    <div style="width:100%;margin-top:auto">${done ? btn('See what’s inside', 'data-go="ingredients"') : '<p class="small muted row" style="justify-content:center">' + ic('lock', 15) + 'Nothing leaves your phone while we check</p>'}</div>
  </div>`;
}});

/* ================= INGREDIENTS ================= */
re('ingredients', { render: function () {
  var f = S.ingFilter;
  var list = INGS.filter(function (i) { return f === 'all' || (f === 'review' ? i.flag : !i.flag); });
  var col = function (i) { return i.match ? 'var(--warn)' : i.flag ? '#E0B85A' : '#8FB58A'; };
  return `${hdr({ step: 4 })}<div class="pad">
    <h1 class="t1">What’s inside.</h1>
    <div class="card" style="gap:12px">
      <div class="row between"><b style="font:400 34px/1 var(--f-d)">12</b><span class="small muted" style="text-align:right">ingredients read<br>from the label</span></div>
      <div class="ib12" role="img" aria-label="9 fine, 1 to check with your routine, 2 matched to your concern">${INGS.map(function (i, k) { return '<i class="' + (i.match ? 'm' : i.flag ? 'w' : '') + '" style="animation-delay:' + (k * .04) + 's"></i>'; }).join('')}</div>
      <div class="leg"><span><i style="background:#8FB58A"></i>9 fine</span><span><i style="background:#E0B85A"></i>1 routine</span><span><i style="background:var(--warn)"></i>2 match you</span></div>
    </div>
    ${segc('ingFilter', [['all', 'All'], ['review', 'To review'], ['fine', 'Fine']])}
    <div class="stack" style="gap:8px">${list.map(function (i, k) {
      var open = !!S.ingOpen[i.id];
      var tag = i.match ? '<span class="tg" style="background:var(--warn-bg);color:var(--warn)">Matches you</span>' : i.flag ? '<span class="tg" style="background:#F6EBCB;color:var(--warn)">Routine</span>' : '<span class="tg" style="background:var(--ok-bg);color:var(--ok)">Fine</span>';
      return '<div><button class="ir' + (i.match ? ' match' : '') + '" data-act="ingToggle:' + i.id + '" aria-expanded="' + open + '" style="animation-delay:' + (k * .03) + 's"><span class="dt" style="background:' + col(i) + '"></span><span class="m"><b>' + i.plain + '</b><small>' + i.inci + '</small></span>' + tag + '</button>' + (open ? '<div class="irx">' + (i.note || i.purpose + '.') + ' <a href="#" data-act="openIng:' + i.id + '" style="color:var(--pri);font-weight:600">More</a></div>' : '') + '</div>';
    }).join('')}</div>
    ${btn('Review the 3 flags', 'data-go="redflags"')}
  </div>`;
}});

/* ================= RED FLAGS ================= */
re('redflags', { render: function () {
  var o = !!S.flagOpen.f1;
  return `${hdr({ step: 5 })}<div class="pad">
    <h1 class="t1">Worth a second look.</h1>
    <div class="rf">
      <div class="rf-h"><span class="ic3">${ic('sparkle', 26)}</span><div><h2>Fragrance</h2><span>Parfum + Linalool · flag 1 of 2</span></div></div>
      <div class="gauge" role="img" aria-label="Risk: moderate"><div class="tr"></div><span class="pt" style="--x:52%"></span><div class="lb"><span>Low</span><span class="on">Moderate</span><span>High</span></div></div>
      <div class="why">
        <div><i>${ic('file', 18)}</i>On label</div><div class="y"><i>${ic('user', 18)}</i>Matches itching</div><div><i>${ic('db', 18)}</i>Known irritant</div><div class="a"><i>${ic('sparkle', 18)}</i>AI checked</div>
      </div>
      <div class="row small" style="gap:8px;color:var(--ok);background:var(--ok-bg);padding:10px 12px;border-radius:14px">${ic('steth', 16)}Rule reviewed by a dermatologist</div>
      <button class="acc-h" style="padding:0" aria-expanded="${o}" data-act="flagOpen:f1"><span>Sources</span>${ic('down', 18)}</button>
      ${o ? srcs(['l', 'u', 'v', 'ai']) : ''}
      <div class="duo"><button class="btn b-s" data-act="sheet:flagWrong">${ic('flag', 16)}Wrong?</button><button class="btn b-s" data-go="find">${ic('steth', 16)}Ask a derm</button></div>
    </div>
    <button class="rf2" data-go="conflict"><span class="ic3">${ic('flask', 20)}</span><span class="li-m"><span class="li-t">Lactic acid</span><span class="li-s">Clashes with your retinol</span></span>${status('routine')}</button>
    ${btn('Check my routine', 'data-go="conflict"')}
  </div>`;
}});

/* ================= CONFLICT ================= */
re('conflict', { render: function () {
  return `${hdr({ step: 6 })}<div class="pad">
    <h1 class="t1">One clash in your routine.</h1>
    <div class="clash">
      <div class="p"><span class="ci"><img src="img/nt-sq.webp" alt=""></span><b>Lactic acid</b><small>This cream</small></div>
      <span class="x" aria-label="clashes with">${ic('alert', 20)}</span>
      <div class="p"><span class="ci"><img src="img/ob-serum.webp" alt=""></span><b>Retinol</b><small>Your night serum</small></div>
    </div>
    <span class="t3">Easy fix: split them</span>
    <div class="ampm"><div class="am"><i>${ic('sun', 18)}</i><b>Morning</b><span>This cream</span></div><div class="pm"><i>${ic('moon', 18)}</i><b>Night</b><span>Retinol serum</span></div></div>
    <div class="row" style="gap:10px;background:var(--surf);border-radius:18px;padding:12px 14px;box-shadow:var(--shadow)">${chip('ok', 'No clash', 'check')}<span class="small">Gentle cleanser</span></div>
    ${btn('See my fit score', 'data-go="score"')}
  </div>`;
}});

/* ================= SOLUTION ================= */
re('solution', { render: function () {
  return `${hdr({ step: 7 })}<div class="pad">
    <h1 class="t1">A better fit for you.</h1>
    <div class="sol">
      <div class="im"><img src="img/alt-barrier.webp" alt="Two open jars of white barrier cream"><span class="bd">${ic('check', 14)}Best fit</span><span class="sc num">${ALT.score}</span></div>
      <div class="bd2">
        <div><span class="small muted">${ALT.brand} · ${ALT.size}</span><h2>${ALT.name}</h2></div>
        <div class="cmpb">
          <div class="r"><span>This pick</span><span class="t"><i style="--w:${ALT.score}%;background:var(--ok)"></i></span><b>${ALT.score}</b></div>
          <div class="r"><span>Your cream</span><span class="t"><i style="--w:58%;background:var(--warn)"></i></span><b>58</b></div>
        </div>
        <div class="rs">${['No fragrance', 'Retinol-safe', 'Barrier care', 'Verified'].map(function (r) { return '<span>' + ic('check', 13) + r + '</span>'; }).join('')}</div>
        <span class="small muted row" style="gap:6px">${ic('shield', 14)}Not sponsored · ranked on fit only</span>
      </div>
    </div>
    <div class="spon"><img src="img/alt-spf.webp" alt=""><span class="li-m"><span class="li-t" style="font-size:14px">Cica Calm Moisturizer</span><span class="li-s">Sponsored · not in your ranking</span></span></div>
    ${btn('Save analysis', 'data-act="saveAnalysis"', 'p', 'bookmark')}
    <div class="duo">${btn('Compare', 'data-go="compare"', 's', 'layers')}${btn('Ask a derm', 'data-go="find"', 's', 'steth')}</div>
  </div>`;
}});

/* one theme only: drop the appearance screen */
(function () { var i = ORDER.indexOf('appearance'); if (i > -1) ORDER.splice(i, 1); delete SCREENS.appearance; })();
