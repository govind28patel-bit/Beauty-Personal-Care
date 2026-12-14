/* DermaSafe prototype — v3 screens (Serenity-inspired, photo-led, less text).
   Overrides the main check flow; keeps ids, titles and groups from flow.js. */
function re(id, def) { var o = SCREENS[id] || {}; SCREENS[id] = Object.assign({ title: o.title, group: o.group, base: o.base, tab: o.tab }, def); if (ORDER.indexOf(id) < 0) ORDER.push(id); }
var LEAFI = '<svg viewBox="0 0 120 200" aria-hidden="true"><path d="M60 196C60 120 52 60 30 8" fill="none" stroke="#56703F" stroke-width="2"/>' + [[56, 160, -40, '#6F8A4A'], [56, 130, 38, '#88A25E'], [52, 100, -45, '#5E7A3E'], [48, 74, 32, '#9CB173'], [42, 50, -50, '#6F8A4A']].map(function (l) { return '<path d="M0 0C14-7 38-6 54 0C38 6 14 7 0 0Z" fill="' + l[3] + '" transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ')"/>'; }).join('') + '</svg>';
var CONCERNS = [['Itching', 'cn-itch'], ['Redness', 'cn-red'], ['Acne', 'cn-acne'], ['Dryness', 'cn-dry'], ['Dark spots', 'cn-spots'], ['Sensitivity', 'cn-sens']];
function cimg(name) { for (var i = 0; i < CONCERNS.length; i++) if (CONCERNS[i][0] === name) return CONCERNS[i][1]; return 'cn-sens'; }

/* ================= ONBOARDING / LOGIN ================= */
S.ob = 0;
re('login', { bleed: function () { return true; }, sb: function () { return S.ob === 1 ? '' : 'light'; }, render: function () {
  var n = S.ob;
  var slides = [
    `<div class="ob-s ob-splash"><span class="mark">${ic('leaf', 28)}</span><h1>DermaSafe</h1><p>Check · Understand · Choose</p>
      <div class="ob-ph"><img src="img/ob-jar.webp" alt="A cream jar on stacked stone plinths with a twig"><span class="ob-tag">${'<i>' + ic('shield', 14) + '</i>'}Derm-reviewed rules</span></div></div>`,
    `<div class="ob-s"><span class="k">Step 1 · Scan</span><h1>Know what touches your skin.</h1><p>Scan any label. We read every ingredient.</p>
      <div class="ob-ph"><img src="img/ob-woman.webp" alt="A woman in a towel applying face cream"><span class="ob-tag"><i>${ic('scan', 14)}</i>12 ingredients read</span><span class="ob-tag r"><i>${ic('alert', 14)}</i>Fragrance found</span></div></div>`,
    `<div class="ob-s"><span class="k">Step 2 · Match</span><h1>Checked against <em style="font-style:italic">you.</em></h1><p>Your allergies, your routine, one clear answer.</p>
      <div class="ob-ph"><img src="img/ob-serum.webp" alt="An amber serum bottle with a dropper on sand"><span class="ob-tag"><i>${ic('check', 14)}</i>Fit score 86 · Safe for you</span></div></div>`
  ];
  if (n === 0) return `<div class="glw"><img src="img/glow.webp" alt="A woman with cream on her cheek holding half an orange"><div class="glw-b">
      <h1>Know Your Skin,<br>Check Simple</h1>
      <p>Your personal skin-safety assistant. Scan a label, see what fits your skin.</p>
      <button class="glw-go" data-act="obGo:1">Get started<i><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></i></button>
      <button class="linkb" style="color:#fff" data-act="sheet:signin">I already have an account</button></div></div>`;
  var nextI = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var dots = '<div class="ob-dots dk">' + [0, 1, 2].map(function (i) { return '<i class="' + (i === n ? 'on' : '') + '"></i>'; }).join('') + '</div>';
  if (n === 1) return `<div class="dt">
    <div class="dt-top"><button data-act="obGo:0" aria-label="Back">${ic('left', 18)}</button><span>How it works</span><button data-act="obGo:2" aria-label="Skip" class="sk">Skip</button></div>
    <div class="dt-ph"><img src="img/ob-centella.webp" alt="A jar of calming pads with a golden splash"></div>
    ${dots}
    <div class="dt-b"><div class="row between"><div class="row" style="gap:6px"><span class="pl">Step 1</span><span class="pl">Scan</span></div><span class="rt">${ic('star', 15)} 5 sec</span></div>
      <h1>Scan any label</h1><p>We read every ingredient on the pack, even the ones hidden under other names.</p>
      <div class="dt-ft"><div><small>Ingredients read</small><b>12 / 12</b></div><button class="dt-go" data-act="obGo:2">Next<i>${nextI}</i></button></div></div>
  </div>`;
  if (n === 2) return `<div class="fl"><img src="img/ob-flourish.webp" alt="A woman holding a serum bottle and dropper">
    <div class="fl-top"><button data-act="obGo:1" aria-label="Back">${ic('left', 18)}</button><span class="who"><img src="img/mv-ava.webp" alt=""><span><b>DermaSafe AI</b><small>Step 2 · Match</small></span></span></div>
    <div class="fl-side"><button aria-label="Save" data-act="toast:${encodeURIComponent('Saved')}">${ic('bookmark', 18)}</button><button aria-label="Share" data-act="toast:${encodeURIComponent('Share link copied')}">${ic('send', 18)}</button><button aria-label="Like" data-act="toast:${encodeURIComponent('♥')}">${ic('heart', 18)}<em>74</em></button></div>
    <div class="fl-b"><h1>Checked<br>Against You!</h1><p>Your allergies, your routine, one clear answer for every product.</p>
      <div class="fl-line"><i></i></div>
      <div class="fl-ft"><span class="th"><img src="img/ob-serum.webp" alt=""></span><span class="nm"><b>Facial Serum</b><small>Fit score · safe for you</small></span><b class="sc">86</b><button data-go="consent">Start</button></div></div>
  </div>`;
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
  var R = [['cleanse', 'Cleanse', 'drop'], ['serum', 'Serum', 'flask'], ['moist', 'Moisturize', 'layers'], ['spf', 'SPF', 'sun'], ['night', 'Night care', 'moon']];
  var done = S.rt || { cleanse: 1 };
  var appt = S.booked ? `<button class="lv-card lv-row" data-go="appointments">${ic('video', 20)}<span style="flex:1"><b>${DOCS[S.doc].name}</b><br><small>${S.day} Oct · ${S.slot}</small></span>${ic('right', 18)}</button>` : '';
  return `<div class="lv">
    <div class="lv-top"><h1>Hello<br>Sarah! <span class="sp">✨</span></h1><div class="lv-ic"><button data-go="notifications" aria-label="Notifications">${ic('bell', 18)}</button><button class="av" data-tab="profile" aria-label="Profile"><img src="img/cn-dry.webp" alt=""></button></div></div>
    <button class="lv-card lv-hero" data-go="history">
      <small class="cap">Your shelf is safe today</small>
      <div class="lv-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#ECEBDD" stroke-width="12"/><circle class="arc" cx="60" cy="60" r="50" fill="none" stroke="#9DB46A" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="82 100" transform="rotate(-90 60 60)"/></svg><span><b>82%</b><small>/100</small><em>Good</em></span></div>
      <div class="lv-ht"><small>Your products look</small><h2>Mostly safe<br>& calm</h2><p>1 product needs a second look.</p><span class="lv-bt">View details</span></div>
    </button>
    <button class="lv-card lv-prog" data-go="redflags"><div><small class="cap">Your check progress</small><b class="lvpc">5<small> checks</small></b><span class="bar"><i style="--w:72%"></i></span><p><b>Fragrance found</b><br>in 1 of 5 products</p></div><img src="img/home-face.webp" alt=""></button>
    <div class="lv-card lv-rt"><div class="row between"><small class="cap">Today’s routine</small><button class="va" data-go="conflict">View all</button></div>
      <div class="rt5">${R.map(function (r) { var on = !!done[r[0]]; return '<button aria-pressed="' + on + '" data-act="rt:' + r[0] + '"><i>' + (on ? ic('check', 18) : ic(r[2], 18)) + '</i>' + r[1] + '</button>'; }).join('')}</div></div>
    ${appt}
    <div class="lv-two"><button class="lv-mini am" data-act="startCheck"><small>${ic('sun', 14)} Morning care</small><b>Scan &amp; check</b><img src="img/nt-sq.webp" alt=""></button><button class="lv-mini pm" data-go="solution"><small>${ic('moon', 14)} Evening care</small><b>Safer swaps</b><img src="img/alt-barrier.webp" alt=""></button></div>
  </div>`;
}});
ACTS.rt = function (k) { S.rt = S.rt || { cleanse: 1 }; S.rt[k] = !S.rt[k]; render(false); };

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

re('concernAI', { bleed: true, sb: 'light', render: function () {
  var C = [['Redness', 'drop', 'raised', '+62%', 'l:6%;t:52%', 'x1:31%;y1:52%'], ['Dryness', 'sun', 'mild', '+28%', 'r:5%;t:36%', ''], ['Texture', 'layers', 'even', '-12%', 'l:6%;t:30%', ''], ['Sensitivity', 'alert', 'likely', '82%', 'r:5%;t:60%', '']];
  var I = [['💧', 'Hydration', '64%', 'Fair'], ['🌹', 'Redness', '62%', 'Raised'], ['✨', 'Barrier', '48%', 'Weak'], ['🔬', 'Texture', '88%', 'Smooth'], ['🌿', 'Sensitive', '82%', 'Likely']];
  var pos = [['6%', '30%', 'l'], ['6%', '52%', 'l'], ['5%', '36%', 'r'], ['5%', '60%', 'r']];
  return `<div class="ana"><img class="ana-ph" src="img/ana-face.webp" alt="Close-up of a woman's face with redness on both cheeks">
    <div class="ana-top"><button data-back aria-label="Back">${ic('left', 18)}</button><button aria-label="About this analysis" data-act="toast:${encodeURIComponent('AI reads your photo + chosen concerns. Not a diagnosis.')}">${ic('info', 18)}</button></div>
    <h1>AI skin<br>analysis</h1>
    ${[['Texture', 'Even', '-12%', 'layers', 'left:6%;top:31%', 'right'], ['Redness', 'Raised', '+62%', 'drop', 'left:6%;top:50%', 'right'], ['Dryness', 'Mild', '+28%', 'sun', 'right:5%;top:37%', 'left'], ['Sensitivity', 'Likely', '82%', 'alert', 'right:5%;top:56%', 'left']].map(function (c, i) {
      return '<div class="co2 ' + c[5] + '" style="' + c[4] + ';animation-delay:' + (.3 + i * .15) + 's"><i>' + ic(c[3], 14) + '</i><span><b>' + c[0] + '</b>' + c[1] + ' ' + c[2] + '</span><em></em></div>'; }).join('')}
    <div class="ana-card"><small class="cap">Insight cards</small>
      <div class="ins5">${I.map(function (x, i) { return '<div style="animation-delay:' + (.6 + i * .08) + 's"><span>' + x[0] + '</span><b>' + x[1] + '</b><em>' + x[2] + '</em><small>' + x[3] + '</small></div>'; }).join('')}</div>
      <p class="ana-n">${ic('sparkle', 13)}A signal, not a diagnosis</p>
      <button class="ana-bt" data-go="add">Check a product for this skin</button>
    </div>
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

/* ================= PROFILE (Mara Vale clone) ================= */
re('profile', { bleed: false, render: function () {
  var T = [['mv-c0', 'Allergies', 'safety'], ['mv-c1', 'Routine', 'conflict'], ['mv-c2', 'My shelf', 'history'], ['mv-c3', 'Saved', 'solution']];
  var SH = ['nt-sq', 'alt-barrier', 'alt-spf', 'ob-serum'];
  var I = [['shield', 'Allergies', 'safety'], ['bell', 'Alerts', 'notifications'], ['lock', 'Privacy', 'privacy'], ['cal', 'Visits', 'appointments'], ['msg', 'Advisors', 'advisors']];
  return `<div class="mv">
    <div class="mv-hd"><span class="nm">Sarah Khan</span><nav><button aria-current="page">Profile</button><button data-tab="history">Checks</button><button data-go="trust">Trust</button></nav><button class="sr" data-go="subscription" aria-label="Settings">${ic('grid', 17)}</button></div>
    <div class="mv-hero"><img src="img/mv-hero.webp" alt=""><span class="arch"></span><span class="ava"><img src="img/mv-ava.webp" alt="Sarah's profile photo"></span></div>
    <div class="mv-b">
      <h1>Sarah Khan</h1>
      <p class="tag"><i></i><em>Sensitive skin, fragrance-free.</em><i></i></p>
      <div class="mv-ic">${I.map(function (x) { return '<button data-go="' + x[2] + '" aria-label="' + x[1] + '">' + ic(x[0], 18) + '</button>'; }).join('')}</div>
      <div class="mv-t">${T.map(function (t, i) { return '<button data-go="' + t[2] + '" style="animation-delay:' + (i * .06) + 's"><img src="img/' + t[0] + '.webp" alt=""><span>' + t[1] + '</span></button>'; }).join('')}</div>
      <button class="mv-ban" data-go="score"><span class="tx"><span class="pl">New report</span><b>Your Monthly<br>Skin Report</b><span class="wb">${ic('file', 14)} View report</span></span><img src="img/mv-ban.webp" alt=""></button>
      <div class="row between" style="margin-top:4px"><h2 class="mv-h2">My Shelf</h2><button class="mv-ar" data-tab="history" aria-label="See all"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>
      <div class="mv-sh">${SH.map(function (x) { return '<span><img src="img/' + x + '.webp" alt=""></span>'; }).join('')}</div>
      <div class="mv-nl">${ic('lock', 20)}<span>Privacy &amp; data controls</span><button data-go="privacy">Manage</button></div>
      <div class="mv-ft"><b>DermaSafe</b><span><a data-go="methodology">Method</a> / <a data-go="trust">Trust</a> / <a data-go="accessibility">Text</a> / <a data-go="pilot">Pilot</a></span></div>
    </div>
  </div>`;
}});
