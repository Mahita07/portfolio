// Builds each page from content.js. Text only ever goes in through textContent.
(function () {
  const content = window.CONTENT;
  const page = document.body.dataset.page;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("still");
  // Things are only hidden-until-seen when this class is present.
  if (!still) document.documentElement.classList.add("anim");

  // el("p.lead", {href}, child, "text") — empty children are skipped.
  function el(spec, ...rest) {
    const [tag, ...classes] = spec.split(".");
    const svg = tag.startsWith("svg:");
    const node = svg ? document.createElementNS("http://www.w3.org/2000/svg", tag.slice(4)) : document.createElement(tag || "div");
    if (classes.length) node.setAttribute("class", classes.join(" "));
    for (const item of rest.flat(Infinity)) {
      if (!item && item !== 0) continue;
      if (typeof item === "object" && !(item instanceof Node)) {
        for (const [key, value] of Object.entries(item)) node.setAttribute(key, value);
      } else node.append(item);
    }
    return node;
  }

  function link(label, url, spec = "a") {
    const href = safeUrl(url);
    if (!href) return null;
    const external = /^https?:/i.test(href);
    return el(spec, external ? { href, target: "_blank", rel: "noopener" } : { href }, label);
  }

  // Delay (seconds) and resting tilt (degrees) for animated things.
  function at(node, delay, tilt) {
    node.style.setProperty("--d", `${delay}s`);
    if (tilt !== undefined) node.style.setProperty("--r", `${tilt}deg`);
    return node;
  }

  const stamp = (text) => el("span.stamp.press", text);
  const hand = (text) => text && el("p.hand.write", text);
  const labels = (topics) => el("ul.labels", topics.map((topic) => el("li", topic)));
  const postmark = (city, date) => el("div.postmark.press", city && el("span", city), el("span", formatDate(date) || "[Date]"));
  const chapter = (id, number, title, ...children) =>
    el("section.chapter", { id }, el("p.chapter-number", `Chapter ${number}`), el("h2", title), children);

  // A picture that develops into view, or a labelled space when there is none.
  function photo(src, alt, caption) {
    const blank = () => el("div.blank", `[${alt}]`);
    let shown = blank();
    if (safeUrl(src)) {
      shown = el("img", { src, alt, loading: "lazy" });
      shown.addEventListener("error", () => shown.replaceWith(blank()));
    }
    return el("figure.photo.develop", shown, caption && el("figcaption", caption));
  }

  function masthead() {
    const home = page === "home" ? "" : "index.html";
    const sections = [["built", "Built"], ["writing", "Writing"], ["talks", "Talks & workshops"], ["about", "About"]];
    const { email, github, linkedin } = content.links;
    const items = [
      link(content.brand, "index.html", "a.brand"),
      ...sections.map(([id, label]) => el("a", { href: `${home}#${id}` }, label)),
      link("GitHub", github),
      link("LinkedIn", linkedin),
      link("Email", `mailto:${email}`),
    ];
    document.getElementById("masthead").append(
      el("nav.menu", { "aria-label": "Site" }, el("ul", items.filter(Boolean).map((a) => el("li", a))))
    );
  }

  function hero() {
    const { heading, intro, label, note } = content.hero;
    const underline = el("svg:svg.underline", { viewBox: "0 0 200 10", preserveAspectRatio: "none", "aria-hidden": "true" },
      el("svg:path", { d: "M2 6 C40 3 70 8 110 5 S170 3 198 6", pathLength: "1" }));
    return el("div.hero", el("p.hero-label", label), el("h1", { id: "headline" }, heading), underline, el("p.hero-intro", intro), hand(note));
  }

  // Contextify drawn from what the repository does: assistant, server and its tools, GitLab.
  function diagram() {
    const { tools, does, name } = content.project;
    const wire = (delay) =>
      at(el("svg:svg.wire", { viewBox: "0 0 60 20", preserveAspectRatio: "none", "aria-hidden": "true" },
        el("svg:path", { d: "M3 10 H57 M10 5 L3 10 L10 15 M50 5 L57 10 L50 15", pathLength: "1" })), delay);
    const readout = el("p.readout", { "aria-live": "polite" }, "Pick a tool to see what it fetches.");
    const buttons = tools.map((tool, i) => {
      const button = el("button", { type: "button", "aria-pressed": "false" }, tool);
      button.addEventListener("click", () => {
        buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        readout.textContent = does[i];
      });
      return button;
    });
    return el("div",
      el("div.diagram",
        at(el("div.node", "AI assistant", el("small", "asks about an MR")), 0),
        wire(0.4),
        at(el("div.node.mid", el("strong", name), "MCP server",
          el("ul.tools", buttons.map((button, i) => at(el("li", button), 0.9 + i * 0.18))),
          el("small", "diffs: only + and − lines")), 0.7),
        wire(1.9),
        at(el("div.node", "GitLab REST API", el("small", "private token, read only")), 2.3)),
      readout);
  }

  function built() {
    const p = content.project;
    return chapter("built", 1, "Things I've built",
      el("article.board.paper.tape.rv",
        el("div.spread", el("h3", p.name), stamp("Independent work")),
        el("p", p.tagline),
        diagram(),
        el("div.spread", labels(p.tech), hand(p.note), el("p.links", link("Code on GitHub", p.repo)))));
  }

  function writing() {
    const tilt = [-1.2, 2, 1.4, -1.6];
    const sheets = content.posts.map((post, i) => {
      const art = el("img", { src: post.art, alt: "" });
      const text = el("div", el("h3", link(post.title, post.url) || post.title), labels(post.topics));
      // The third sheet puts its drawing underneath.
      const body = i === 2 ? [text, art] : [art, text];
      return at(el(`article.sheet.paper.rv.s${i % 4}.${i % 2 ? "pin" : "tape"}`, body), i * 0.12, tilt[i % 4]);
    });
    return chapter("writing", 2, "Things I've written down", el("div.sheets", sheets));
  }

  // Slides sit in a stack; clicking moves the top one to the back.
  function slideStack(slides) {
    const order = slides.map((_, i) => i);
    const cards = slides.map((slide) =>
      el("button", { type: "button", "aria-label": `Next slide. Showing: ${slide.alt}` }, el("img", { src: slide.src, alt: slide.alt })));
    const lay = () => order.forEach((card, depth) => {
      cards[card].style.transform = `translate(${depth * 9}px, ${depth * 8}px) rotate(${depth * 1.4 - 0.5}deg)`;
      cards[card].style.zIndex = slides.length - depth;
      cards[card].tabIndex = depth ? -1 : 0;
    });
    cards.forEach((card) => card.addEventListener("click", () => {
      const hadFocus = document.activeElement === card;
      order.push(order.shift());
      lay();
      if (hadFocus) cards[order[0]].focus();
    }));
    lay();
    return el("div.slides", cards);
  }

  // Everything on the notice board drops in and gets its own pin.
  function notice(size, i, ...children) {
    const tilts = [-1.4, 1.6, -0.8, 1.2, -1.8, 0.9];
    return at(el(`article.notice.${size}`, el("span.tack", { "aria-hidden": "true" }), children), (i % 4) * 0.18, tilts[i % tilts.length]);
  }

  const sessionLinks = (session) => el("p.links", session.links.map((l) => link(l.label, l.url)));
  const withWhom = (session) => session.with && `with ${session.with}`;

  function talks() {
    const f = content.featured;
    const of = (kind) => newestFirst(content.sessions.filter((s) => s.kind === kind));

    const featured = notice("lead", 0,
      el("div.spread", stamp("Solo talk"), postmark(f.city, f.date)),
      slideStack(f.slides),
      el("h3", f.title),
      el("p.links", link("Flip through the deck", f.deck), link("Event page", f.eventUrl)));

    const workshops = of("workshop").map((s, i) => {
      // The multi-agent workshop ran in two cities: one notice, two postmarks.
      const marks = s.city === "Pune and Bengaluru"
        ? [postmark("Bengaluru", "2026-03-14"), postmark("Pune", "2026-05-16")]
        : [postmark(s.city, s.date)];
      return notice(i ? "half" : "side", i + 1,
        photo(s.photo, "Event photo", withWhom(s)),
        el("div.marks", marks),
        el("h3", (s.links[0] && link(s.title, s.links[0].url)) || s.title),
        sessionLinks(s));
    });

    const cards = of("talk").map((s, i) =>
      notice("card", i + 4,
        el("p.where", [s.city, formatDate(s.date) || "[Date]"].filter(Boolean).join(" · ")),
        el("h3", (s.links[0] && link(s.title, s.links[0].url)) || s.title),
        hand(withWhom(s))));

    return chapter("talks", 3, "Talks & workshops", el("div.notice-board", featured, workshops, cards));
  }

  function aboutAndCommunity() {
    const c = content.community;
    const post = content.posts.find((p) => p.id === c.related);
    return el("div.duo",
      chapter("about", 4, "About",
        el("div.about-card.paper.rv",
          el("div.pin", photo(content.aboutPhoto, "Photo of Mahita")),
          el("div", content.about.map((text) => el("p", text))))),
      chapter("community", 5, "Community",
        at(el("div.ticket.rv",
          link(`${c.title} · ${c.badge}`, c.url, "a.badge.press"),
          el("div",
            el("p", c.detail),
            el("p.links", link("See the badge", c.url), post && link("What I learned", post.url), link("My GitHub", content.links.github)))), 0.15)));
  }

  function contact() {
    const { email, github, linkedin } = content.links;
    return chapter("contact", 6, "Get in touch",
      el("div.envelope.rv",
        el("div.letter",
          el("div.postage.press", el("img", { src: content.posts[3].art, alt: "" })),
          el("p.lead", content.closing),
          el("p", link(email, `mailto:${email}`)),
          el("p.links", link("GitHub", github), link("LinkedIn", linkedin)),
          el("p.hand.write", "Mahita"))));
  }

  // Mark things as seen when they scroll into view; the stylesheet does the rest.
  function watch() {
    const targets = document.querySelectorAll(".rv, .press, .write, .develop, .diagram, .underline, .notice");
    if (still || !("IntersectionObserver" in window)) return targets.forEach((n) => n.classList.add("in"));
    const see = (node, target, options) => {
      new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        node.classList.add("in");
        observer.disconnect();
      }, options).observe(target);
    };
    // A fully clipped element never reports as visible, so watch its parent.
    targets.forEach((n) => see(n, n.classList.contains("write") ? n.parentElement : n, { rootMargin: "0px 0px -8% 0px" }));
  }

  const PAGES = { home: () => [hero(), built(), writing(), talks(), aboutAndCommunity(), contact()] };
  // Pages still to be written.
  const PENDING = { built: "Things I've built", writing: "Things I've written down", talks: "Talks & workshops", about: "About" };
  const pending = () => [
    el("h1.page-title", PENDING[page]),
    el("p", "This page is next in the queue."),
    link("← Back home", "index.html"),
  ];

  masthead();
  document.getElementById("main").append(...(PAGES[page] || pending)().filter(Boolean));
  document.getElementById("footer").append(el("p", content.brand));

  const headline = document.getElementById("headline");
  if (headline) playIntro(headline, [[content.hero.heading]], { reducedMotion: still });
  watch();

  // Content is built after load, so jump to a linked section ourselves.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
