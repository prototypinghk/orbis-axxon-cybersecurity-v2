/**
 * DOM rendering utilities for bilingual text nodes.
 */
function bilingualSpan(field, className = "") {
  const span = document.createElement("span");
  span.setAttribute("data-lang-en", field.en);
  span.setAttribute("data-lang-bg", field.bg);
  span.textContent = field.en;
  if (className) span.className = className;
  return span;
}

function createOrbisLogo() {
  const wrap = document.createElement("div");
  wrap.id = "orbis-logo";
  wrap.className = "orbis-logo";

  if (BRAND.logo) {
    const img = document.createElement("img");
    img.src = BRAND.logo;
    img.alt = "ORBIS Digital Services";
    wrap.append(img);
  } else {
    wrap.innerHTML = `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="#0192AF"/>
        <circle cx="30" cy="20" r="14" fill="#03C9E3"/>
        <circle cx="24" cy="24" r="10" fill="#05070B"/>
      </svg>`;
  }

  return wrap;
}

function createBrandHeader() {
  const brand = document.createElement("div");
  brand.className = "brand";
  brand.append(createOrbisLogo());
  return brand;
}

function createSectionLabel(field) {
  const label = document.createElement("div");
  label.className = "section-label";

  const line = document.createElement("div");
  line.className = "section-label__line";

  const text = bilingualSpan(field, "section-label__text");
  label.append(line, text);
  return label;
}

function createTitleWithAccent(titleField, accentField) {
  const h = document.createElement("h2");
  h.className = "heading-xl";

  const accentEn = accentField.en;
  const accentBg = accentField.bg;
  const beforeEn = titleField.en.replace(accentEn, "").trim();
  const beforeBg = titleField.bg.replace(accentBg, "").trim();

  const before = document.createElement("span");
  before.setAttribute("data-lang-en", beforeEn ? `${beforeEn} ` : "");
  before.setAttribute("data-lang-bg", beforeBg ? `${beforeBg} ` : "");
  before.textContent = beforeEn ? `${beforeEn} ` : "";

  h.append(before, bilingualSpan(accentField, "text-accent"));
  return h;
}

function createPlainTitle(field) {
  const h = document.createElement("h2");
  h.className = "heading-xl";
  h.append(bilingualSpan(field));
  return h;
}

function createBoxesArea(child) {
  const wrap = document.createElement("div");
  wrap.className = "slide__boxes-area";
  wrap.append(child);
  return wrap;
}

function createSplitTitle(field) {
  const h = document.createElement("h1");
  h.className = "heading-xl title-split";

  const line1 = document.createElement("span");
  line1.className = "title-split__line";
  line1.setAttribute("data-lang-en", field.en.line1);
  line1.setAttribute("data-lang-bg", field.bg.line1);
  line1.textContent = field.en.line1;

  const line2 = document.createElement("span");
  line2.className = "title-split__line";
  line2.setAttribute("data-lang-en", field.en.line2);
  line2.setAttribute("data-lang-bg", field.bg.line2);
  line2.textContent = field.en.line2;

  h.append(line1, line2);
  return h;
}

function createRichCard(card) {
  const el = document.createElement("article");
  el.className = "dashboard-card";

  const top = document.createElement("div");
  top.className = "dashboard-card__top";

  const iconWrap = document.createElement("div");
  iconWrap.className = "dashboard-card__icon-wrap";
  const icon = document.createElement("span");
  icon.className = "dashboard-card__icon";
  icon.textContent = card.icon;
  iconWrap.append(icon);
  top.append(iconWrap);

  if (card.badge) {
    top.append(bilingualSpan(card.badge, "tech-badge"));
  }

  el.append(top);
  el.append(bilingualSpan(card.title, "dashboard-card__title"));
  el.append(bilingualSpan(card.body, "dashboard-card__body"));

  if (card.tags) {
    const tags = document.createElement("div");
    tags.className = "dashboard-card__tags";
    card.tags.forEach((tag) => tags.append(bilingualSpan(tag, "tag-pill")));
    el.append(tags);
  }

  if (card.stat) {
    const foot = document.createElement("div");
    foot.className = "dashboard-card__foot";
    const statVal = document.createElement("span");
    statVal.className = "dashboard-card__stat";
    statVal.textContent = card.stat;
    foot.append(statVal, bilingualSpan(card.statLabel, "dashboard-card__stat-label"));
    el.append(foot);
  }

  return el;
}

function createBulletList(items, className = "value-panel__list") {
  const list = document.createElement("ul");
  list.className = className;
  items.forEach((item) => {
    const li = document.createElement("li");
    li.append(bilingualSpan(item));
    list.append(li);
  });
  return list;
}

function createWatermark() {
  const wm = document.createElement("div");
  wm.className = "watermark";
  wm.textContent = BRAND.watermark;
  return wm;
}

function createSlideFooter() {
  const footer = document.createElement("div");
  footer.className = "slide-footer";
  footer.textContent = BRAND.footerDate;
  return footer;
}

function createGlowOrbs() {
  const container = document.createDocumentFragment();
  const cyan = document.createElement("div");
  cyan.className = "glow-orb glow-orb--cyan";
  cyan.style.top = "10%";
  cyan.style.left = "20%";
  const deep = document.createElement("div");
  deep.className = "glow-orb glow-orb--deep";
  deep.style.bottom = "15%";
  deep.style.right = "25%";
  container.append(cyan, deep);
  return container;
}

function createGridBg(animated = false) {
  const grid = document.createElement("div");
  grid.className = `grid-bg${animated ? " grid-bg--animated" : ""}`;
  return grid;
}

function createMetricsBar(metrics) {
  const bar = document.createElement("div");
  bar.className = "metrics-bar";
  metrics.forEach((m) => {
    const metric = document.createElement("div");
    metric.className = "metric";
    const value = document.createElement("div");
    value.className = "metric__value";
    value.textContent = m.value;
    metric.append(value, bilingualSpan(m.label, "metric__label"));
    bar.append(metric);
  });
  return bar;
}
