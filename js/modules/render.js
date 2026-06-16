/**
 * Builds all slide DOM from the content registry.
 */
class SlideRenderer {
  constructor(container) {
    this.container = container;
  }

  render() {
    this.container.innerHTML = "";
    SLIDES.forEach((slide, index) => {
      const el = this.#renderSlide(slide, index);
      if (index === 0) el.classList.add("active");
      this.container.append(el);
    });
  }

  #renderSlide(slide, index) {
    const el = document.createElement("section");
    el.className = `slide slide--${slide.type}`;
    el.dataset.slide = String(index);
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", `Slide ${index + 1}`);

    el.append(createGridBg(slide.type === "title"));
    el.append(createGlowOrbs());
    el.append(createWatermark());

    const content = document.createElement("div");
    content.className = "slide__content";

    switch (slide.type) {
      case "title":
        this.#renderTitle(slide, content);
        break;
      case "rich-cards":
        this.#renderRichCards(slide, content);
        break;
      case "portfolio":
        this.#renderPortfolio(slide, content);
        break;
      case "portfolio-showcase":
        this.#renderPortfolioShowcase(slide, content);
        break;
      case "matrix":
        this.#renderMatrix(slide, content);
        break;
      case "platform":
        this.#renderPlatform(slide, content);
        break;
      case "value-prop":
        this.#renderValueProp(slide, content);
        break;
      case "roadmap":
        this.#renderRoadmap(slide, content);
        break;
      case "qa":
        this.#renderQA(slide, content);
        break;
    }

    el.append(content);
    return el;
  }

  #renderTitle(slide, content) {
    const hero = document.createElement("div");
    hero.className = "slide__hero";
    hero.append(bilingualSpan(slide.slogan, "slogan"));
    hero.append(createSplitTitle(slide.title));
    hero.append(bilingualSpan(slide.intro, "intro-text"));
    content.append(hero);

    const bottom = document.createElement("div");
    bottom.className = "slide__bottom";
    bottom.append(createMetricsBar(slide.metrics));
    content.append(bottom);
  }

  #renderRichCards(slide, content) {
    content.append(createSectionLabel(slide.sectionLabel));
    content.append(createTitleWithAccent(slide.title, slide.titleAccent));

    const grid = document.createElement("div");
    grid.className = slide.layout === "grid-2" ? "card-grid card-grid--2" : "card-grid card-grid--3";
    slide.cards.forEach((card) => grid.append(createRichCard(card)));
    content.append(createBoxesArea(grid));
  }

  #renderPortfolio(slide, content) {
    content.append(createPlainTitle(slide.title));

    const grid = document.createElement("div");
    grid.className = "portfolio-grid";

    slide.sections.forEach((section) => {
      const block = document.createElement("div");
      block.className = "portfolio-block";
      block.append(bilingualSpan(section.title, "portfolio-block__title"));
      block.append(createBulletList(section.items, "portfolio-block__list"));
      grid.append(block);
    });

    content.append(grid);
  }

  #renderPortfolioShowcase(slide, content) {
    content.append(createSectionLabel(slide.sectionLabel));
    content.append(createPlainTitle(slide.title));

    const subtitle = document.createElement("p");
    subtitle.className = "showcase-subtitle";
    subtitle.append(bilingualSpan(slide.subtitle));
    content.append(subtitle);

    const grid = document.createElement("div");
    grid.className = "client-showcase";

    slide.clients.forEach((client, i) => {
      const card = document.createElement("article");
      card.className = `client-showcase__card${client.featured ? " client-showcase__card--featured" : ""}`;
      card.style.setProperty("--delay", `${i * 0.08}s`);

      const icon = document.createElement("div");
      icon.className = "client-showcase__icon";
      icon.textContent = client.icon;

      const body = document.createElement("div");
      body.className = "client-showcase__body";
      body.append(bilingualSpan(client.sector, "client-showcase__sector"));
      body.append(bilingualSpan(client.name, "client-showcase__name"));

      const tags = document.createElement("div");
      tags.className = "client-showcase__tags";
      client.services.forEach((s) => tags.append(bilingualSpan(s, "client-showcase__tag")));
      body.append(tags);

      card.append(icon, body);
      grid.append(card);
    });

    content.append(createBoxesArea(grid));
  }

  #renderPlatform(slide, content) {
    content.append(createSectionLabel(slide.sectionLabel));
    content.append(createPlainTitle(slide.title));

    const grid = document.createElement("div");
    grid.className = "platform-grid";

    slide.cards.forEach((card, i) => {
      const el = document.createElement("article");
      el.className = "platform-card";
      el.style.setProperty("--delay", `${i * 0.06}s`);

      const iconWrap = document.createElement("div");
      iconWrap.className = "platform-card__icon-wrap";
      const icon = document.createElement("span");
      icon.className = "platform-card__icon";
      icon.textContent = card.icon;
      iconWrap.append(icon);
      el.append(iconWrap);

      el.append(bilingualSpan(card.title, "platform-card__title"));
      el.append(bilingualSpan(card.body, "platform-card__body"));
      grid.append(el);
    });

    content.append(createBoxesArea(grid));
  }

  #renderMatrix(slide, content) {
    content.append(createSectionLabel(slide.sectionLabel));
    content.append(createTitleWithAccent(slide.title, slide.titleAccent));

    const grid = document.createElement("div");
    grid.className = "card-grid card-grid--6";
    slide.cards.forEach((card) => grid.append(createRichCard(card)));
    content.append(createBoxesArea(grid));
  }

  #renderValueProp(slide, content) {
    content.append(createSectionLabel(slide.sectionLabel));
    content.append(createPlainTitle(slide.title));

    const comparison = document.createElement("div");
    comparison.className = "value-showcase";

    const left = document.createElement("div");
    left.className = "value-showcase__col value-showcase__col--risk";
    left.append(bilingualSpan(slide.left.label, "value-showcase__label"));
    slide.left.items.forEach((item) => left.append(this.#createValueItem(item, "risk")));

    const right = document.createElement("div");
    right.className = "value-showcase__col value-showcase__col--gain";
    right.append(bilingualSpan(slide.right.label, "value-showcase__label"));
    slide.right.items.forEach((item) => right.append(this.#createValueItem(item, "gain")));

    comparison.append(left, right);
    content.append(createBoxesArea(comparison));
  }

  #createValueItem(item, variant) {
    const card = document.createElement("div");
    card.className = `value-item value-item--${variant}`;

    const icon = document.createElement("span");
    icon.className = "value-item__icon";
    icon.textContent = item.icon;

    const text = document.createElement("div");
    text.className = "value-item__text";
    text.append(bilingualSpan(item.title, "value-item__title"));
    text.append(bilingualSpan(item.body, "value-item__body"));

    card.append(icon, text);
    return card;
  }

  #renderRoadmap(slide, content) {
    content.append(createSectionLabel(slide.sectionLabel));
    content.append(createPlainTitle(slide.title));

    const flow = document.createElement("div");
    flow.className = "roadmap-flow roadmap-flow--enhanced";

    slide.steps.forEach((step, i) => {
      const stepEl = document.createElement("div");
      stepEl.className = "roadmap-step roadmap-step--enhanced";

      const num = document.createElement("div");
      num.className = "roadmap-step__num";
      num.textContent = step.number;

      const body = document.createElement("div");
      body.className = "roadmap-step__body";
      body.append(bilingualSpan(step.title, "roadmap-step__title"));
      body.append(bilingualSpan(step.body, "roadmap-step__text"));
      if (step.detail) {
        body.append(bilingualSpan(step.detail, "roadmap-step__detail"));
      }

      stepEl.append(num, body);
      flow.append(stepEl);

      if (i < slide.steps.length - 1) {
        const arrow = document.createElement("div");
        arrow.className = "roadmap-step__arrow";
        arrow.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        flow.append(arrow);
      }
    });

    content.append(createBoxesArea(flow));
  }

  #renderQA(slide, content) {
    content.classList.add("slide__content--qa");

    content.append(createSectionLabel(slide.sectionLabel));
    content.append(bilingualSpan(slide.heading, "qa-heading"));
    content.append(bilingualSpan(slide.sub, "qa-sub"));

    const contactGrid = document.createElement("div");
    contactGrid.className = "contact-grid";

    slide.contacts.forEach((c) => {
      const item = document.createElement("div");
      item.className = "dashboard-card dashboard-card--contact";
      item.append(bilingualSpan(c.label, "contact-item__label"));

      const value = document.createElement("div");
      value.className = "contact-item__value";
      value.textContent = c.value;
      item.append(value);

      contactGrid.append(item);
    });

    content.append(contactGrid);
  }
}
