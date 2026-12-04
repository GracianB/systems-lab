/* Optional browser features never own startup. */
const mediaMatches = (query) => {
  try { return typeof window.matchMedia === "function" && window.matchMedia(query).matches; }
  catch { return false; }
};
const scheduleFrame = (callback) => typeof window.requestAnimationFrame === "function"
  ? window.requestAnimationFrame(callback) : window.setTimeout(callback, 16);
function persistURL(key, value) {
  try { const url = new URL(location.href); url.searchParams.set(key, value); history.replaceState(null, "", url); }
  catch { /* Sandboxed embeds retain working controls. */ }
}
(function () {
  const LANG_KEY = "lab-lang";
  const THEME_KEY = "lab-theme";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let currentLang = "es";
  let theme = "dark";

  function pack() {
    return (window.LAB_I18N && (window.LAB_I18N[currentLang] || window.LAB_I18N.es)) || {};
  }

  const vortexWindow = $("#vortex-window");
  const vortexStart = $("[data-vortex-start]");
  const vortexStop = $("[data-vortex-stop]");
  vortexStart?.addEventListener("click", () => {
    if (!vortexWindow || vortexWindow.querySelector("iframe")) return;
    const frame = document.createElement("iframe");
    frame.src = "https://vortex-gilt-xi.vercel.app/";
    frame.title = "Vórtice — live interactive particle field";
    frame.allow = "fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    vortexWindow.append(frame);
    vortexWindow.classList.add("is-running");
    vortexStart.hidden = true;
    vortexStop.hidden = false;
    frame.focus();
  });
  vortexStop?.addEventListener("click", () => {
    vortexWindow?.querySelector("iframe")?.remove();
    vortexWindow?.classList.remove("is-running");
    vortexStop.hidden = true;
    vortexStart.hidden = false;
    vortexStart.focus();
  });

  function syncAgent() {
    const frame = document.querySelector(".agent-stage iframe");
    if (frame) frame.contentWindow?.postMessage({ type: "lab-settings", lang: currentLang, theme }, location.origin);
  }
  document.querySelector(".agent-stage iframe")?.addEventListener("load", syncAgent);
  // Opt-in loading: WebKit may indefinitely defer a loading="lazy" iframe inside
  // a closed <details>. Assign the real src only after the visitor expands it.
  const agentDisclosure = document.querySelector("#agente");
  const agentFrame = agentDisclosure?.querySelector("iframe[data-src]");
  function loadAgentFrame() {
    if (!agentFrame?.dataset.src) return;
    agentFrame.src = agentFrame.dataset.src;
    agentFrame.removeAttribute("data-src");
  }
  function openAgent() {
    if (agentDisclosure?.open) loadAgentFrame();
  }
  // The click is the explicit user intent; load immediately instead of relying
  // exclusively on a delayed toggle event in a busy Firefox/WebKit process.
  const agentSummary = agentDisclosure?.querySelector("summary");
  agentSummary?.addEventListener("click", () => {
    if (!agentDisclosure.open) loadAgentFrame();
  });
  agentDisclosure?.addEventListener("toggle", openAgent);
  const chiPreview = document.querySelector("#chi-preview");
  const chiFrame = chiPreview?.querySelector("iframe[data-src]");
  function loadChiFrame() {
    if (!chiFrame?.dataset.src) return;
    chiFrame.src = chiFrame.dataset.src;
    chiFrame.removeAttribute("data-src");
  }
  chiPreview?.querySelector("summary")?.addEventListener("click", () => {
    if (!chiPreview.open) loadChiFrame();
  });
  chiPreview?.addEventListener("toggle", () => { if (chiPreview.open) loadChiFrame(); });
  // A direct /#agente link is an intentional request to open this optional demo.
  function openLinkedAgent() {
    if (location.hash === "#agente" && agentDisclosure) {
      agentDisclosure.open = true;
      openAgent();
    }
  }
  window.addEventListener("hashchange", openLinkedAgent);
  openLinkedAgent();
  openAgent();

  function applyLang(code, persist) {
    currentLang = code === "en" ? "en" : "es";
    const t = pack();
    $("[data-menu-toggle]")?.setAttribute("aria-label", t.menu || "Menu");
    syncAgent();
    const labels = currentLang === "en" ? ["Main navigation", "Experience explorer", "Dark theme", "Light theme", "Close menu", "Customer support agent demo"] : ["Navegación principal", "Explorador de experiencias", "Tema oscuro", "Tema claro", "Cerrar menú", "Demostración del agente de soporte"];
    [".nav", ".cover-atlas", '[data-set-theme="dark"]', '[data-set-theme="light"]', "[data-drawer-close]"].forEach((selector, i) => $(selector)?.setAttribute("aria-label", labels[i]));
    $(".agent-stage iframe")?.setAttribute("title", labels[5]);
    const labelsByLanguage = currentLang === "en"
      ? ["Language", "Theme", "Mobile navigation", "Ecosystem"]
      : ["Idioma", "Tema", "Navegación móvil", "Ecosistema"];
    $$(".topbar-actions .seg").forEach((group, index) =>
      group.setAttribute("aria-label", labelsByLanguage[index]));
    $(".drawer-panel")?.setAttribute("aria-label", labelsByLanguage[2]);
    $(".foot-links")?.setAttribute("aria-label", labelsByLanguage[3]);
    $$(".topbar-actions [data-set-theme]").forEach((button) => {
      button.title = button.dataset.setTheme === "dark" ? labels[2] : labels[3];
    });
    document.documentElement.lang = t.htmlLang || currentLang;
    document.documentElement.setAttribute("data-lang", currentLang);
    if (t.title) document.title = t.title;
    $$('[data-i18n]').forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    $$('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (t[k]) el.innerHTML = t[k];
    });
    $$('[data-set-lang]').forEach((b) => {
      const on = b.getAttribute("data-set-lang") === currentLang;
      b.setAttribute("aria-pressed", String(on));
      b.classList.toggle("is-active", on);
    });
    if (persist !== false) {
      try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
      persistURL("lang", currentLang);
    }
  }

  function applyTheme() {
    syncAgent();
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f7fa" : "#06080d");
    $$('[data-set-theme]').forEach((btn) => {
      const on = btn.getAttribute("data-set-theme") === theme;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function setTheme(next, persist) {
    theme = next === "light" ? "light" : "dark";
    if (persist !== false) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
      persistURL("theme", theme);
    }
    // Apply synchronously: startup and rapid toggles cannot depend on an animation.
    if (persist !== false && window.innerWidth >= 900 && typeof document.startViewTransition === "function" && !mediaMatches("(prefers-reduced-motion: reduce)")) {
      try {
        const transition = document.startViewTransition(() => applyTheme());
        transition.updateCallbackDone?.catch(() => applyTheme());
        transition.finished?.catch(() => {});
      } catch { applyTheme(); }
    }
    applyTheme();
  }

  try {
    const s = localStorage.getItem(LANG_KEY);
    if (s === "en" || s === "es") currentLang = s;
  } catch (e) {}
  try {
    const s = localStorage.getItem(THEME_KEY);
    if (s === "light" || s === "dark") theme = s;
  } catch (e) {}

  const params = new URLSearchParams(location.search);
  if (params.get("lang") === "en" || params.get("lang") === "es") currentLang = params.get("lang");
  if (params.get("theme") === "light" || params.get("theme") === "dark") theme = params.get("theme");

  applyLang(currentLang, false);
  setTheme(theme, false);

  const drawer = document.getElementById("drawer");
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const drawerClose = document.querySelector("[data-drawer-close]");
  let menuOpen = false;
  let menuReturnFocus = menuBtn;

  function setMenu(open) {
    if (!drawer || !menuBtn) return;

    if (open) menuReturnFocus = menuBtn; // Pointer activation in WebKit may not focus the toggle.
    menuOpen = Boolean(open);
    drawer.hidden = !menuOpen;
    drawer.classList.toggle("is-open", menuOpen);
    menuBtn.classList.toggle("is-open", menuOpen);
    drawer.dataset.state = menuOpen ? "open" : "closed";
    menuBtn.setAttribute("aria-expanded", String(menuOpen));
    drawer.setAttribute("aria-hidden", String(!menuOpen));
    document.body.classList.toggle("menu-on", menuOpen);
    document.querySelectorAll(".topbar, main, .foot").forEach((el) => { el.inert = menuOpen; });

    if (menuOpen) {
      const first = drawer.querySelector("a");
      // Keep user-initiated focus inside the drawer if it moved before RAF.
      // WebKit can execute this frame after the user has already focused a link.
      scheduleFrame(() => {
        if (!menuOpen || drawer.contains(document.activeElement)) return;
        first?.focus();
      });
    } else {
      const target = menuReturnFocus instanceof HTMLElement && menuReturnFocus.isConnected ? menuReturnFocus : menuBtn;
      scheduleFrame(() => {
        if (!menuOpen) target?.focus();
      });
    }
  }

  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;
    const langBtn = e.target.closest("[data-set-lang]");
    if (langBtn) { e.preventDefault(); applyLang(langBtn.getAttribute("data-set-lang")); return; }
    const th = e.target.closest("[data-set-theme]");
    if (th) { e.preventDefault(); setTheme(th.getAttribute("data-set-theme")); return; }
  });

  menuBtn?.addEventListener("click", () => setMenu(!menuOpen));
  drawerClose?.addEventListener("click", () => setMenu(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer || e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (!menuOpen) return;

    if (e.key === "Escape") {
      e.preventDefault();
      setMenu(false);
      return;
    }

    if (e.key === "Tab") {
      const drawerLinks = [...drawer.querySelectorAll("a[href]")].filter(link => link.getClientRects().length);
      const lastDrawerLink = drawerLinks.at(-1);
      if (!e.shiftKey && document.activeElement === lastDrawerLink && drawerClose) { e.preventDefault(); drawerClose.focus(); return; }
      if (e.shiftKey && document.activeElement === drawerClose && lastDrawerLink) { e.preventDefault(); lastDrawerLink.focus(); return; }
      const focusable = [...drawer.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])")];
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  const reduce = mediaMatches("(prefers-reduced-motion: reduce)");

  /* —— contextual navigation —— */
  (function activeSection() {
    const links = [...document.querySelectorAll('.nav a[href^="#"]')];
    if (!links.length || !("IntersectionObserver" in window)) return;
    const sections = links
      .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
      .filter(({ section }) => section);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (!visible.length) return;
      const current = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0].target;
      sections.forEach(({ link, section }) => {
        const active = section === current;
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-22% 0px -58% 0px", threshold: 0 });
    sections.forEach(({ section }) => observer.observe(section));
  })();

  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".hero-frame, .cover-node, .feat, .cs-hero, .lab-more-card").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* —— product showroom: pointer-aware cards + accessible project dossiers —— */
  (function productShowroomInteractions() {
    const cards = [...document.querySelectorAll(".product-tile")];
    if (!cards.length) return;

    // Keep visual enhancements in a first-party stylesheet so the site's strict CSP stays intact.
    if (!document.querySelector('link[data-showcase-interactions]')) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "./showcase-interactions.css";
      stylesheet.dataset.showcaseInteractions = "";
      document.head.append(stylesheet);
    }

    const english = () => document.documentElement.dataset.lang === "en";
    const motionOK = !mediaMatches("(prefers-reduced-motion: reduce)");
    const finePointer = mediaMatches("(hover: hover) and (pointer: fine)");
    const dialog = document.createElement("dialog");
    dialog.className = "showcase-dialog";
    dialog.setAttribute("aria-labelledby", "showcase-dialog-title");
    dialog.setAttribute("aria-describedby", "showcase-dialog-description");
    const panel = document.createElement("div");
    panel.className = "showcase-dialog-panel";
    const close = document.createElement("button");
    close.type = "button";
    close.className = "showcase-dialog-close";
    close.textContent = "×";
    close.setAttribute("aria-label", "Cerrar ficha");
    const kicker = document.createElement("p");
    kicker.className = "showcase-dialog-kicker";
    const heading = document.createElement("h2");
    heading.id = "showcase-dialog-title";
    const status = document.createElement("span");
    status.className = "showcase-dialog-status";
    const description = document.createElement("p");
    description.id = "showcase-dialog-description";
    description.className = "showcase-dialog-description";
    const stackTitle = document.createElement("h3");
    stackTitle.className = "showcase-dialog-subhead";
    const stack = document.createElement("ul");
    stack.className = "showcase-dialog-stack";
    const action = document.createElement("a");
    action.className = "showcase-dialog-action";
    const actionNote = document.createElement("p");
    actionNote.className = "showcase-dialog-note";
    panel.append(close, kicker, heading, status, description, stackTitle, stack, action, actionNote);
    dialog.append(panel);
    document.body.append(dialog);

    let returnFocus = null;
    function openDossier(card, trigger) {
      const titleText = card.querySelector("h3")?.textContent.trim() || "Project";
      const copy = card.querySelector(".product-tile-description")?.textContent.trim() || "";
      const domain = card.querySelector(".product-tile-domain")?.textContent.trim();
      const badge = card.querySelector(".product-access")?.textContent.trim() || "";
      const technologies = [...card.querySelectorAll(".product-stack span")].map((item) => item.textContent.trim()).filter(Boolean);
      const destination = card.querySelector(".product-tile-actions a[href], a.product-main-link[href]");
      returnFocus = trigger;
      kicker.textContent = domain || (english() ? "SYSTEMS LAB / PROJECT DOSSIER" : "SYSTEMS LAB / FICHA DE PROYECTO");
      heading.textContent = titleText;
      status.textContent = badge;
      description.textContent = copy;
      stackTitle.textContent = english() ? "TOOLS & BUILDING BLOCKS" : "TECNOLOGÍAS Y COMPONENTES";
      stack.replaceChildren();
      if (technologies.length) {
        for (const technology of technologies) {
          const item = document.createElement("li");
          item.textContent = technology;
          stack.append(item);
        }
        stack.hidden = false;
        stackTitle.hidden = false;
      } else {
        stack.hidden = true;
        stackTitle.hidden = true;
      }
      if (destination) {
        action.href = destination.href;
        action.textContent = destination.textContent.trim() || (english() ? "Open project ↗" : "Abrir proyecto ↗");
        action.target = destination.target || "_self";
        action.rel = destination.rel || "";
        action.hidden = false;
        actionNote.textContent = "";
      } else {
        action.removeAttribute("href");
        action.hidden = true;
        actionNote.textContent = english()
          ? "This project is documented for context; it does not have a public demo link."
          : "Este proyecto se documenta como contexto; no dispone de una demo pública.";
      }
      close.setAttribute("aria-label", english() ? "Close project dossier" : "Cerrar ficha del proyecto");
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      close.focus();
    }

    for (const card of cards) {
      const copy = card.querySelector(".product-tile-copy");
      if (!copy) continue;
      const inspect = document.createElement("button");
      inspect.type = "button";
      inspect.className = "product-inspect";
      inspect.textContent = english() ? "Inspect project" : "Explorar ficha";
      inspect.setAttribute("aria-label", `${inspect.textContent}: ${card.querySelector("h3")?.textContent.trim() || "project"}`);
      inspect.addEventListener("click", () => openDossier(card, inspect));
      copy.append(inspect);

      if (!motionOK || !finePointer) continue;
      let pending = 0;
      let point = null;
      const reset = () => {
        if (pending) cancelAnimationFrame(pending);
        pending = 0;
        point = null;
        card.classList.remove("is-pointer-active");
        card.style.removeProperty("--pointer-x");
        card.style.removeProperty("--pointer-y");
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
      };
      card.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
        card.classList.add("is-pointer-active");
      });
      card.addEventListener("pointermove", (event) => {
        if ((event.pointerType !== "mouse" && event.pointerType !== "pen") || pending) return;
        const bounds = card.getBoundingClientRect();
        point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, width: bounds.width, height: bounds.height };
        pending = scheduleFrame(() => {
          pending = 0;
          if (!point) return;
          const x = point.x / Math.max(point.width, 1);
          const y = point.y / Math.max(point.height, 1);
          card.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`);
          card.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`);
          card.style.setProperty("--tilt-x", `${((x - .5) * 4).toFixed(2)}deg`);
          card.style.setProperty("--tilt-y", `${((.5 - y) * 4).toFixed(2)}deg`);
        });
      });
      card.addEventListener("pointerleave", reset);
      card.addEventListener("pointercancel", reset);
    }

    close.addEventListener("click", () => dialog.close?.());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close?.();
    });
    dialog.addEventListener("close", () => {
      if (returnFocus?.isConnected) returnFocus.focus();
    });
  })();
})();
