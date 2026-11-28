/* ============================================================
   BOICHITRO WELFARE ASSOCIATION
   OFFICIAL WEBSITE JAVASCRIPT — FINAL EDITION 2026

   Custom Website Development & Maintenance
   FrostyFalcon

   Developer Profile:
   https://www.linkedin.com/in/gourab-karmakar-629895323/

   File: js/script.js

   ============================================================
   TABLE OF CONTENTS
   ============================================================

   01. Global Configuration
   02. Global Utilities
   03. Page Loader
   04. Premium Animation Engine
   05. Shared Scroll Engine
   06. Luxury Mist Navigation
   07. Mobile Navigation
   08. Smooth Scrolling
   09. Active Navigation
   10. Scroll Progress
   11. Cinematic Hero Entrance
   12. Hero Parallax
   13. Scroll Reveal
   14. Section Animations
   15. Staggered Card Animations
   16. Image Entrance
   17. Hero Slider
   18. Continuous Community Gallery
   19. Generic Sliders
   20. Slider Performance
   21. Numerical Counters
   22. Image Hover Interactions
   23. Button Feedback
   24. Featured Initiative
   25. Back to Top
   26. Lazy Image Loading
   27. Image Error Handling
   28. Existing Animation Library Support
   29. Escape Key Support
   30. External Link Security
   31. Copyright Year
   32. Developer Attribution
   33. Developer Console Signature
   34. Reduced Motion Management
   35. Final Page Load
   36. Website Initialization
   37. Website Startup
   38. Contact Configuration
   39. Contact Messages
   40. Contact Validation
   41. Contact Submission

   ============================================================ */

(function () {

  "use strict";


  /* ==========================================================
     01. GLOBAL CONFIGURATION
     ========================================================== */

  const CONFIG = Object.freeze({

    developer: "FrostyFalcon",

    developerURL:
      "https://www.linkedin.com/in/gourab-karmakar-629895323/",

    organisation: "Boichitro Welfare Association",

    scrollDuration: 850,

    revealDuration: 950,

    staggerDelay: 110,

    counterDuration: 1800,

    gallerySpeed: 45,

    parallaxStrength: 0.10,

    backToTopThreshold: 500,

    loaderTimeout: 5000

  });


  /* ==========================================================
     02. GLOBAL UTILITIES
     ========================================================== */

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));

  const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const desktopPointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  const prefersReducedMotion = () =>
    motionPreference.matches;

  const clamp = (value, minimum, maximum) =>
    Math.min(Math.max(value, minimum), maximum);

  const easeOutCubic = (value) =>
    1 - Math.pow(1 - value, 3);

  const easeInOutQuart = (value) =>
    value < 0.5
      ? 8 * Math.pow(value, 4)
      : 1 - Math.pow(-2 * value + 2, 4) / 2;

  const PREMIUM_EASING =
    "cubic-bezier(0.22, 1, 0.36, 1)";


  /* Prevent duplicate initialization */

  if (window.__FrostyFalconBWAInitialized) {
    return;
  }

  window.__FrostyFalconBWAInitialized = true;


  /* Safe component initialization */

  function initializeComponent(name, callback) {

    try {

      callback();

    } catch (error) {

      console.warn(
        "[FrostyFalcon] Component:",
        name,
        error
      );

    }

  }


  /* ==========================================================
     03. PAGE LOADER
     ========================================================== */

  let loaderHidden = false;

  function hideSiteLoader() {

    if (loaderHidden) {
      return;
    }

    loaderHidden = true;

    document.body.classList.add("page-loaded");

    const loaders = $$(".site-loader, .preloader");

    loaders.forEach(function (loader) {

      loader.classList.add("loaded");

      loader.setAttribute("aria-hidden", "true");

      loader.style.pointerEvents = "none";

      loader.style.transition = prefersReducedMotion()
        ? "none"
        : "opacity 650ms ease";

      loader.style.opacity = "0";

      window.setTimeout(function () {

        loader.remove();

      }, prefersReducedMotion() ? 0 : 650);

    });

  }


  function initLoader() {

    if (document.readyState === "complete") {

      hideSiteLoader();

    } else {

      window.addEventListener(
        "load",
        hideSiteLoader,
        { once: true }
      );

    }

    window.setTimeout(
      hideSiteLoader,
      CONFIG.loaderTimeout
    );

  }


  /* ==========================================================
     04. PREMIUM ANIMATION ENGINE

     Native browser animation system.
     No additional dependencies.
     ========================================================== */

  const managedAnimations = new Set();


  function animateElement(
    element,
    keyframes,
    options = {}
  ) {

    if (
      !element ||
      prefersReducedMotion() ||
      typeof element.animate !== "function"
    ) {

      return null;

    }

    const animation = element.animate(

      keyframes,

      {

        duration: CONFIG.revealDuration,

        easing: PREMIUM_EASING,

        fill: "none",

        ...options

      }

    );

    managedAnimations.add(animation);

    function cleanup() {

      managedAnimations.delete(animation);

    }

    animation.addEventListener(
      "finish",
      cleanup,
      { once: true }
    );

    animation.addEventListener(
      "cancel",
      cleanup,
      { once: true }
    );

    return animation;

  }


  /* ==========================================================
     05. SHARED SCROLL ENGINE

     Single animation-frame scroll handler.
     ========================================================== */

  const scrollCallbacks = new Set();

  let scrollFrame = null;


  function runScrollUpdates() {

    scrollFrame = null;

    const scrollY = Math.max(

      window.scrollY ||
      document.documentElement.scrollTop ||
      0,

      0

    );

    const viewportHeight = window.innerHeight;

    const documentHeight =
      document.documentElement.scrollHeight;

    const scrollLimit = Math.max(

      documentHeight - viewportHeight,

      0

    );

    const progress = scrollLimit > 0

      ? clamp(scrollY / scrollLimit, 0, 1)

      : 0;

    const state = {

      scrollY,

      viewportHeight,

      documentHeight,

      scrollLimit,

      progress

    };

    scrollCallbacks.forEach(function (callback) {

      try {

        callback(state);

      } catch (error) {

        console.warn(
          "[FrostyFalcon] Scroll update:",
          error
        );

      }

    });

  }


  function requestScrollUpdate() {

    if (scrollFrame !== null) {
      return;
    }

    scrollFrame = window.requestAnimationFrame(
      runScrollUpdates
    );

  }


  function registerScrollCallback(callback) {

    scrollCallbacks.add(callback);

    requestScrollUpdate();

  }


  function initScrollEngine() {

    window.addEventListener(

      "scroll",

      requestScrollUpdate,

      { passive: true }

    );

    window.addEventListener(

      "resize",

      requestScrollUpdate,

      { passive: true }

    );

    window.addEventListener(

      "load",

      requestScrollUpdate,

      { once: true }

    );

    if ("ResizeObserver" in window) {

      const observer = new ResizeObserver(
        requestScrollUpdate
      );

      observer.observe(document.body);

    }

    requestScrollUpdate();

  }


  /* ==========================================================
     06. LUXURY MIST NAVIGATION REVEAL

     Enabled on:
     - index.html
     - initiatives.html
     - Future internal pages

     Developer: FrostyFalcon

     Hidden on entry.
     Reveals after a slight scroll.
     Gradual mist-to-clear animation.
     ========================================================== */

  function initNavbar() {

    const navbar = $(".site-nav") || $(".navbar");

    if (!navbar) {
      return;
    }


    /* --------------------------------------------------------
       06.01 — ANIMATION CONFIGURATION
       -------------------------------------------------------- */

    const NAV_CONFIG = {

      revealThreshold: 45,

      hideThreshold: 5,

      revealDelay: 250,

      revealDuration: 1500,

      hideDuration: 650,

      mistBlur: 14,

      verticalOffset: 22,

      easing: "cubic-bezier(0.16, 1, 0.3, 1)"

    };


    /* --------------------------------------------------------
       06.02 — NAVIGATION FOUNDATION
       -------------------------------------------------------- */

    Object.assign(navbar.style, {

      position: "fixed",

      top: "0",

      left: "0",

      right: "0",

      width: "100%",

      zIndex: "1030",

      willChange: "transform, opacity, filter",

      transition: "none"

    });


    /* --------------------------------------------------------
       06.03 — NAVIGATION STATE
       -------------------------------------------------------- */

    let isVisible = null;

    let revealTimer = null;


    function getScrollPosition() {

      return Math.max(

        window.scrollY ||

        document.documentElement.scrollTop ||

        0,

        0

      );

    }


    function hasActiveNavigation() {

      return Boolean(

        navbar.contains(document.activeElement) ||

        $(".navbar-collapse.show", navbar) ||

        $(".navbar-collapse.collapsing", navbar)

      );

    }


    /* --------------------------------------------------------
       06.04 — CLEAR PENDING REVEAL
       -------------------------------------------------------- */

    function clearRevealTimer() {

      if (revealTimer !== null) {

        window.clearTimeout(revealTimer);

        revealTimer = null;

      }

    }


    /* --------------------------------------------------------
       06.05 — MIST TRANSITION ENGINE
       -------------------------------------------------------- */

    function setTransition(visible) {

      if (prefersReducedMotion()) {

        navbar.style.transition = "none";

        return;

      }

      const duration = visible

        ? NAV_CONFIG.revealDuration

        : NAV_CONFIG.hideDuration;

      navbar.style.transition = [

        "transform " +
        duration + "ms " +
        NAV_CONFIG.easing,

        "opacity " +
        duration + "ms ease-in-out",

        "filter " +
        duration + "ms ease-out",

        "background-color 500ms ease",

        "box-shadow 500ms ease"

      ].join(", ");

    }


    /* --------------------------------------------------------
       06.06 — SHOW OR HIDE NAVIGATION
       -------------------------------------------------------- */

    function setNavbarVisibility(
      visible,
      immediate = false
    ) {

      clearRevealTimer();

      if (
        visible === isVisible &&
        !immediate
      ) {

        return;

      }

      isVisible = visible;

      if (immediate) {

        navbar.style.transition = "none";

      } else {

        setTransition(visible);

      }


      /* Visible state */

      if (visible) {

        navbar.style.transform =
          "translate3d(0, 0, 0)";

        navbar.style.opacity = "1";

        navbar.style.filter = "blur(0px)";

        navbar.style.pointerEvents = "auto";

        navbar.classList.add(

          "scrolled",

          "navbar-revealed"

        );

        navbar.classList.remove(
          "navbar-hidden"
        );

      }


      /* Hidden mist state */

      else {

        navbar.style.transform =

          "translate3d(0, -" +

          NAV_CONFIG.verticalOffset +

          "px, 0)";

        navbar.style.opacity = "0";

        navbar.style.filter =

          "blur(" +

          NAV_CONFIG.mistBlur +

          "px)";

        navbar.style.pointerEvents = "none";

        navbar.classList.remove(

          "scrolled",

          "navbar-revealed"

        );

        navbar.classList.add(
          "navbar-hidden"
        );

      }

    }


    /* --------------------------------------------------------
       06.07 — DELAYED CINEMATIC REVEAL
       -------------------------------------------------------- */

    function scheduleNavbarReveal() {

      if (

        isVisible ||

        revealTimer !== null

      ) {

        return;

      }

      if (prefersReducedMotion()) {

        setNavbarVisibility(true, true);

        return;

      }

      revealTimer = window.setTimeout(

        function () {

          revealTimer = null;

          if (

            getScrollPosition() >=
              NAV_CONFIG.revealThreshold ||

            hasActiveNavigation()

          ) {

            setNavbarVisibility(true);

          }

        },

        NAV_CONFIG.revealDelay

      );

    }


    /* --------------------------------------------------------
       06.08 — INITIAL PAGE STATE

       Same behavior across all website pages.
       -------------------------------------------------------- */

    setNavbarVisibility(

      getScrollPosition() >=
        NAV_CONFIG.revealThreshold ||

      hasActiveNavigation(),

      true

    );


    /* --------------------------------------------------------
       06.09 — SCROLL-BASED NAVIGATION CONTROL
       -------------------------------------------------------- */

    registerScrollCallback(function (state) {

      const scrollY = Math.max(
        state.scrollY,
        0
      );

      if (hasActiveNavigation()) {

        setNavbarVisibility(true);

        return;

      }

      if (
        scrollY >= NAV_CONFIG.revealThreshold
      ) {

        scheduleNavbarReveal();

        return;

      }

      clearRevealTimer();

      if (
        scrollY <= NAV_CONFIG.hideThreshold
      ) {

        setNavbarVisibility(false);

      }

    });


    /* --------------------------------------------------------
       06.10 — KEYBOARD ACCESSIBILITY
       -------------------------------------------------------- */

    navbar.addEventListener(

      "focusin",

      function () {

        setNavbarVisibility(true, true);

      }

    );

    navbar.addEventListener(

      "focusout",

      function () {

        window.requestAnimationFrame(
          requestScrollUpdate
        );

      }

    );


    /* --------------------------------------------------------
       06.11 — MOBILE MENU SUPPORT
       -------------------------------------------------------- */

    navbar.addEventListener(

      "show.bs.collapse",

      function () {

        setNavbarVisibility(true, true);

      }

    );

    navbar.addEventListener(

      "shown.bs.collapse",

      function () {

        setNavbarVisibility(true, true);

      }

    );

    navbar.addEventListener(

      "hidden.bs.collapse",

      requestScrollUpdate

    );


    /* --------------------------------------------------------
       06.12 — BROWSER HISTORY RESTORATION
       -------------------------------------------------------- */

    window.addEventListener(

      "pageshow",

      function (event) {

        if (event.persisted) {

          setNavbarVisibility(

            getScrollPosition() >=
              NAV_CONFIG.revealThreshold ||

            hasActiveNavigation(),

            true

          );

        }

        requestScrollUpdate();

      }

    );


    /* --------------------------------------------------------
       06.13 — REDUCED MOTION SUPPORT
       -------------------------------------------------------- */

    if (motionPreference.addEventListener) {

      motionPreference.addEventListener(

        "change",

        function () {

          clearRevealTimer();

          if (prefersReducedMotion()) {

            setNavbarVisibility(

              getScrollPosition() >=
                NAV_CONFIG.revealThreshold ||

              hasActiveNavigation(),

              true

            );

          } else {

            setTransition(isVisible);

          }

          requestScrollUpdate();

        }

      );

    }

  }


  /* ==========================================================
     07. MOBILE NAVIGATION
     ========================================================== */

  function closeMobileNavigation() {

    const collapse = $(".navbar-collapse.show");

    if (!collapse) {
      return;
    }

    if (
      window.bootstrap &&
      window.bootstrap.Collapse
    ) {

      const instance =
        window.bootstrap.Collapse.getOrCreateInstance(

          collapse,

          { toggle: false }

        );

      instance.hide();

    } else {

      collapse.classList.remove("show");

      const toggler = $(".navbar-toggler");

      if (toggler) {

        toggler.setAttribute(
          "aria-expanded",
          "false"
        );

      }

    }

  }


  function initMobileNavigation() {

    const navbar = $(".site-nav") || $(".navbar");

    if (!navbar) {
      return;
    }

    navbar.addEventListener(

      "click",

      function (event) {

        const link = event.target.closest("a");

        if (!link) {
          return;
        }

        if (

          link.classList.contains("nav-link") ||

          link.classList.contains("btn-bwa")

        ) {

          closeMobileNavigation();

        }

      }

    );

    document.addEventListener(

      "click",

      function (event) {

        if (!navbar.contains(event.target)) {

          closeMobileNavigation();

        }

      }

    );

  }


  /* ==========================================================
     08. PREMIUM SMOOTH SCROLLING
     ========================================================== */

  let activeScrollAnimation = null;

  let previousScrollBehavior = null;


  function cancelSmoothScroll() {

    if (activeScrollAnimation !== null) {

      window.cancelAnimationFrame(
        activeScrollAnimation
      );

      activeScrollAnimation = null;

    }

    if (previousScrollBehavior !== null) {

      document.documentElement.style.scrollBehavior =
        previousScrollBehavior;

      previousScrollBehavior = null;

    }

  }


  function smoothScrollTo(

    destination,

    duration = CONFIG.scrollDuration,

    onComplete = null

  ) {

    cancelSmoothScroll();

    const maximumScroll = Math.max(

      document.documentElement.scrollHeight -
      window.innerHeight,

      0

    );

    destination = clamp(

      destination,

      0,

      maximumScroll

    );

    previousScrollBehavior =
      document.documentElement.style.scrollBehavior;

    document.documentElement.style.scrollBehavior =
      "auto";

    const startPosition = window.scrollY;

    const distance = destination - startPosition;

    if (

      prefersReducedMotion() ||

      Math.abs(distance) < 2

    ) {

      window.scrollTo(0, destination);

      cancelSmoothScroll();

      if (typeof onComplete === "function") {

        onComplete();

      }

      return;

    }

    const startTime = performance.now();

    function step(currentTime) {

      const progress = clamp(

        (currentTime - startTime) / duration,

        0,

        1

      );

      const eased = easeInOutQuart(progress);

      window.scrollTo(

        0,

        startPosition + distance * eased

      );

      if (progress < 1) {

        activeScrollAnimation =
          window.requestAnimationFrame(step);

      } else {

        cancelSmoothScroll();

        if (typeof onComplete === "function") {

          onComplete();

        }

      }

    }

    activeScrollAnimation =
      window.requestAnimationFrame(step);

  }


  function getNavbarHeight() {

    const navbar = $(".site-nav") || $(".navbar");

    return navbar

      ? navbar.getBoundingClientRect().height

      : 0;

  }


  function getAnchorTarget(hash) {

    if (!hash || hash === "#") {
      return null;
    }

    try {

      return document.getElementById(
        decodeURIComponent(hash.slice(1))
      );

    } catch (error) {

      return null;

    }

  }


  function focusAnchorTarget(target) {

    const hadTabIndex =
      target.hasAttribute("tabindex");

    if (!hadTabIndex) {

      target.setAttribute("tabindex", "-1");

    }

    target.focus({ preventScroll: true });

    if (!hadTabIndex) {

      target.addEventListener(

        "blur",

        function () {

          target.removeAttribute("tabindex");

        },

        { once: true }

      );

    }

  }


  function initSmoothScroll() {

    document.addEventListener(

      "click",

      function (event) {

        const link = event.target.closest("a[href]");

        if (

          !link ||

          event.defaultPrevented ||

          event.button !== 0 ||

          event.ctrlKey ||

          event.metaKey ||

          event.shiftKey ||

          event.altKey ||

          link.hasAttribute("download") ||

          (
            link.target &&
            link.target !== "_self"
          )

        ) {

          return;

        }

        const href = link.getAttribute("href");

        if (href === "#") {

          event.preventDefault();

          return;

        }

        let url;

        try {

          url = new URL(
            link.href,
            window.location.href
          );

        } catch (error) {

          return;

        }

        const samePage =

          url.origin === location.origin &&

          url.pathname === location.pathname &&

          url.search === location.search;

        if (!samePage || !url.hash) {
          return;
        }

        const target = getAnchorTarget(url.hash);

        if (!target) {
          return;
        }

        event.preventDefault();

        closeMobileNavigation();

        const navbar = $(".site-nav") || $(".navbar");

        const collapse = navbar

          ? $(".navbar-collapse", navbar)

          : null;

        function scrollToTarget() {

          const destination =

            target.getBoundingClientRect().top +

            window.scrollY -

            getNavbarHeight() -

            12;

          smoothScrollTo(

            destination,

            CONFIG.scrollDuration,

            function () {

              focusAnchorTarget(target);

            }

          );

          if (location.hash !== url.hash) {

            try {

              history.pushState(
                null,
                "",
                url.hash
              );

            } catch (error) {

              // Scrolling remains available.

            }

          }

        }

        if (

          collapse &&

          collapse.classList.contains("collapsing")

        ) {

          let completed = false;

          function finish() {

            if (completed) {
              return;
            }

            completed = true;

            scrollToTarget();

          }

          collapse.addEventListener(

            "hidden.bs.collapse",

            finish,

            { once: true }

          );

          window.setTimeout(finish, 450);

        } else {

          scrollToTarget();

        }

      }

    );


    /* Allow visitors to interrupt animated scrolling */

    ["wheel", "touchstart", "pointerdown"].forEach(

      function (eventName) {

        window.addEventListener(

          eventName,

          cancelSmoothScroll,

          { passive: true }

        );

      }

    );

    document.addEventListener(

      "keydown",

      function (event) {

        const scrollKeys = [

          "ArrowUp",

          "ArrowDown",

          "PageUp",

          "PageDown",

          "Home",

          "End",

          " "

        ];

        if (scrollKeys.includes(event.key)) {

          cancelSmoothScroll();

        }

      }

    );

  }


  /* ==========================================================
     09. INTELLIGENT ACTIVE NAVIGATION
     ========================================================== */

  function initActiveNavigation() {

    const navbar = $(".site-nav") || $(".navbar");

    if (!navbar) {
      return;
    }

    const links = $$(".nav-link[href]", navbar);

    const entries = [];

    links.forEach(function (link) {

      let url;

      try {

        url = new URL(link.href, location.href);

      } catch (error) {

        return;

      }

      if (

        url.origin !== location.origin ||

        url.pathname !== location.pathname ||

        url.search !== location.search ||

        !url.hash

      ) {

        return;

      }

      const target = getAnchorTarget(url.hash);

      if (target) {

        entries.push({

          link,

          target

        });

      }

    });

    if (!entries.length) {
      return;
    }

    let currentLink = null;

    registerScrollCallback(function (state) {

      const marker =

        getNavbarHeight() +

        Math.min(

          state.viewportHeight * 0.20,

          140

        );

      let selected = null;

      let closestPosition = -Infinity;

      entries.forEach(function (entry) {

        const rectangle =
          entry.target.getBoundingClientRect();

        if (

          rectangle.top <= marker &&

          rectangle.top > closestPosition

        ) {

          selected = entry;

          closestPosition = rectangle.top;

        }

      });

      if (

        state.scrollLimit > 0 &&

        state.scrollY >= state.scrollLimit - 5

      ) {

        selected = entries[entries.length - 1];

      }

      if (!selected) {

        selected = entries[0];

      }

      if (selected.link === currentLink) {
        return;
      }

      links.forEach(function (link) {

        link.classList.remove("active");

        link.removeAttribute("aria-current");

      });

      selected.link.classList.add("active");

      selected.link.setAttribute(

        "aria-current",

        "location"

      );

      currentLink = selected.link;

    });

  }


  /* ==========================================================
     10. MINIMAL SCROLL PROGRESS INDICATOR
     ========================================================== */

  function initScrollProgress() {

    if ($("#bwa-scroll-progress")) {
      return;
    }

    const progressBar =
      document.createElement("div");

    progressBar.id = "bwa-scroll-progress";

    progressBar.setAttribute(
      "aria-hidden",
      "true"
    );

    Object.assign(progressBar.style, {

      position: "fixed",

      top: "0",

      left: "0",

      width: "100%",

      height: "3px",

      background:
        "linear-gradient(90deg, #c9630d, #f3a15b)",

      transform: "scaleX(0)",

      transformOrigin: "left center",

      opacity: "0",

      pointerEvents: "none",

      zIndex: "1100",

      transition: prefersReducedMotion()
        ? "none"
        : "opacity 400ms ease"

    });

    document.body.appendChild(progressBar);

    registerScrollCallback(function (state) {

      progressBar.style.transform =

        "scaleX(" + state.progress + ")";

      const navbar = $(".site-nav") || $(".navbar");

      const navbarVisible = !navbar ||

        navbar.classList.contains(
          "navbar-revealed"
        );

      progressBar.style.opacity =

        state.scrollY > 45 && navbarVisible

          ? "1"

          : "0";

    });

  }


  /* ==========================================================
     11. CINEMATIC HERO ENTRANCE
     ========================================================== */

  function initHeroEntrance() {

    const hero = $(".hero");

    if (!hero) {
      return;
    }

    const selectors = [

      ".hero-content .eyebrow",

      ".hero-content .display-title",

      ".hero-content .hero-copy",

      ".hero-content .hero-actions",

      ".hero-scroll"

    ];

    const elements = selectors

      .map(function (selector) {

        return $(selector, hero);

      })

      .filter(Boolean);

    elements.forEach(function (element, index) {

      element.dataset.heroAnimated = "true";

      element.classList.add(

        "is-visible",

        "visible"

      );

      if (element.closest("[data-aos]")) {
        return;
      }

      animateElement(

        element,

        [

          {

            opacity: 0,

            transform: "translate3d(0, 28px, 0)"

          },

          {

            opacity: 1,

            transform: "translate3d(0, 0, 0)"

          }

        ],

        {

          duration: 1150,

          delay: index * 160 + 100,

          fill: "backwards"

        }

      );

    });

  }


  /* ==========================================================
     12. SUBTLE HERO PARALLAX

     Desktop only.
     ========================================================== */

  function initHeroParallax() {

    const hero = $(".hero");

    if (!hero) {
      return;
    }

    const backgrounds = $$(

      ".hero-bg, .hero-image, .hero-background",

      hero

    );

    if (!backgrounds.length) {
      return;
    }

    const originalTransforms = backgrounds.map(

      function (element) {

        return element.style.transform;

      }

    );

    registerScrollCallback(function () {

      const enabled =

        !prefersReducedMotion() &&

        desktopPointer.matches &&

        window.innerWidth >= 992;

      if (!enabled) {

        backgrounds.forEach(function (element, index) {

          element.style.transform =
            originalTransforms[index];

        });

        return;

      }

      const rectangle =
        hero.getBoundingClientRect();

      if (rectangle.bottom <= 0) {
        return;
      }

      const maximumOffset = Math.min(

        rectangle.height * 0.035,

        35

      );

      const distance = clamp(

        -rectangle.top * CONFIG.parallaxStrength,

        0,

        maximumOffset

      );

      backgrounds.forEach(function (element) {

        element.style.transform =

          "translate3d(0, " +

          distance +

          "px, 0) scale(1.08)";

      });

    });

  }


  /* ==========================================================
     13. SCROLL REVEAL ANIMATION
     ========================================================== */

  function initRevealAnimation() {

    const elements = $$(".reveal").filter(

      function (element) {

        return element.dataset.heroAnimated !== "true";

      }

    );

    if (!elements.length) {
      return;
    }

    function reveal(element) {

      element.classList.add(

        "is-visible",

        "visible"

      );

    }

    if (

      prefersReducedMotion() ||

      !("IntersectionObserver" in window)

    ) {

      elements.forEach(reveal);

      return;

    }

    const observer = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (!entry.isIntersecting) {
            return;
          }

          reveal(entry.target);

          observer.unobserve(entry.target);

        });

      },

      {

        threshold: 0.01,

        rootMargin: "0px 0px -20px 0px"

      }

    );

    elements.forEach(function (element) {

      observer.observe(element);

      element.addEventListener(

        "focusin",

        function () {

          reveal(element);

          observer.unobserve(element);

        },

        { once: true }

      );

    });

    if (motionPreference.addEventListener) {

      motionPreference.addEventListener(

        "change",

        function (event) {

          if (event.matches) {

            elements.forEach(reveal);

            observer.disconnect();

          }

        }

      );

    }

  }


  /* ==========================================================
     14. EDITORIAL SECTION ANIMATIONS
     ========================================================== */

  function initSectionAnimations() {

    if (

      prefersReducedMotion() ||

      !("IntersectionObserver" in window)

    ) {

      return;

    }

    const selectors = [

      ".section-title",

      ".section-heading",

      ".initiatives-header",

      ".initiative-section-heading",

      ".initiative-intro-copy",

      ".footer-cta"

    ];

    const elements = $$(selectors.join(",")).filter(

      function (element) {

        return (

          !element.closest(".hero") &&

          !element.closest(".reveal") &&

          !element.closest("[data-aos]") &&

          !element.querySelector(".reveal")

        );

      }

    );

    const uniqueElements = elements.filter(

      function (element) {

        return !elements.some(function (other) {

          return other !== element &&
            other.contains(element);

        });

      }

    );

    const observer = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (!entry.isIntersecting) {
            return;
          }

          animateElement(

            entry.target,

            [

              {

                opacity: 0.25,

                transform: "translate3d(0, 20px, 0)"

              },

              {

                opacity: 1,

                transform: "translate3d(0, 0, 0)"

              }

            ],

            {

              duration: 1000

            }

          );

          observer.unobserve(entry.target);

        });

      },

      {

        threshold: 0.08

      }

    );

    uniqueElements.forEach(function (element) {

      observer.observe(element);

    });

  }


  /* ==========================================================
     15. STAGGERED CARD ANIMATIONS
     ========================================================== */

  function initCardStagger() {

    const selectors = [

      ".programme-card",

      ".team-card",

      ".boichitro-team-card",

      ".initiative-item",

      ".approach-item",

      ".impact-card"

    ];

    const cards = $$(selectors.join(","));

    if (

      !cards.length ||

      prefersReducedMotion()

    ) {

      return;

    }

    const groups = new Map();

    const delays = new WeakMap();

    const observer = "IntersectionObserver" in window

      ? new IntersectionObserver(

          function (entries) {

            entries.forEach(function (entry) {

              if (!entry.isIntersecting) {
                return;
              }

              const card = entry.target;

              animateElement(

                card,

                [

                  {

                    opacity: 0.25,

                    transform: "translate3d(0, 24px, 0)"

                  },

                  {

                    opacity: 1,

                    transform: "translate3d(0, 0, 0)"

                  }

                ],

                {

                  duration: 950,

                  delay: delays.get(card) || 0,

                  fill: "backwards"

                }

              );

              observer.unobserve(card);

            });

          },

          {

            threshold: 0.05

          }

        )

      : null;

    cards.forEach(function (card) {

      const parent = card.parentElement;

      const index = groups.get(parent) || 0;

      groups.set(parent, index + 1);

      const delay =

        (index % 4) * CONFIG.staggerDelay;

      delays.set(card, delay);

      if (card.classList.contains("reveal")) {

        card.style.transitionDelay = delay + "ms";

        function clearDelay(event) {

          if (

            event.target === card &&

            event.propertyName === "opacity"

          ) {

            card.style.transitionDelay = "";

            card.removeEventListener(

              "transitionend",

              clearDelay

            );

          }

        }

        card.addEventListener(

          "transitionend",

          clearDelay

        );

        return;

      }

      if (

        card.closest(".reveal") ||

        card.closest("[data-aos]")

      ) {

        return;

      }

      if (observer) {

        observer.observe(card);

      }

    });

  }


  /* ==========================================================
     16. PREMIUM IMAGE ENTRANCE
     ========================================================== */

  function initImageEntrance() {

    if (

      prefersReducedMotion() ||

      !("IntersectionObserver" in window)

    ) {

      return;

    }

    const images = $$(

      ".initiative-item-image img, " +

      ".boichitro-team-card img, " +

      ".about-image img, " +

      ".team-card img"

    );

    const observer = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (!entry.isIntersecting) {
            return;
          }

          const image = entry.target;

          function revealImage() {

            if (!image.naturalWidth) {
              return;
            }

            animateElement(

              image,

              [

                {

                  opacity: 0.45,

                  filter: "saturate(0.75)"

                },

                {

                  opacity: 1,

                  filter: "saturate(1)"

                }

              ],

              {

                duration: 1100

              }

            );

          }

          if (image.complete && image.naturalWidth) {

            revealImage();

          } else {

            image.addEventListener(

              "load",

              revealImage,

              { once: true }

            );

          }

          observer.unobserve(image);

        });

      },

      {

        threshold: 0.12

      }

    );

    images.forEach(function (image) {

      observer.observe(image);

    });

  }


  /* ==========================================================
     17. HERO SLIDER
     ========================================================== */

  const managedSliders = [];


  function initHeroSlider() {

    const slider = $(".home-slider .swiper");

    if (

      !slider ||

      slider.swiper ||

      typeof window.Swiper !== "function"

    ) {

      return;

    }

    const slideCount =
      $$(".swiper-slide", slider).length;

    if (slideCount < 2) {
      return;
    }

    const instance = new window.Swiper(

      slider,

      {

        slidesPerView: 1,

        loop: true,

        speed: prefersReducedMotion() ? 0 : 1100,

        effect: "fade",

        fadeEffect: {

          crossFade: true

        },

        autoplay: prefersReducedMotion()

          ? false

          : {

              delay: 5500,

              disableOnInteraction: false,

              pauseOnMouseEnter: true

            },

        navigation: {

          nextEl: $(".home-slider .icon-arrow-right"),

          prevEl: $(".home-slider .icon-arrow-left")

        },

        keyboard: {

          enabled: true,

          onlyInViewport: true

        },

        a11y: {

          enabled: true

        }

      }

    );

    managedSliders.push(instance);

  }


  /* ==========================================================
     18. CONTINUOUS COMMUNITY GALLERY

     Original working circular marquee preserved.

     - Constant movement speed
     - Seamless looping
     - No zigzag movement
     - No reverse-direction jumps
     - Accessible pause control
     - Automatic performance management
     ========================================================== */

  function initCommunitySlider() {

    const gallery = $(".community-swiper");

    if (!gallery) {
      return;
    }

    if (
      gallery.dataset.marqueeInitialized === "true"
    ) {

      return;

    }

    if (gallery.swiper) {

      gallery.swiper.destroy(true, true);

    }

    const track = $(".swiper-wrapper", gallery);

    if (!track) {
      return;
    }

    const originals = Array.from(

      track.children

    ).filter(function (slide) {

      return slide.classList.contains(
        "gallery-card"
      );

    });

    if (!originals.length) {
      return;
    }

    gallery.dataset.marqueeInitialized = "true";

    gallery.classList.add("community-infinite");

    track.removeAttribute("style");


    /* --------------------------------------------------------
       Original gallery group
       -------------------------------------------------------- */

    const group = document.createElement("div");

    group.className = "community-marquee-group";

    originals.forEach(function (slide) {

      slide.removeAttribute("style");

      slide.classList.remove(

        "swiper-slide-active",

        "swiper-slide-next",

        "swiper-slide-prev"

      );

      $$("img", slide).forEach(function (image) {

        image.loading = "eager";

        if (image.dataset.src) {

          image.src = image.dataset.src;

          image.removeAttribute("data-src");

        }

        if (image.dataset.srcset) {

          image.srcset = image.dataset.srcset;

          image.removeAttribute("data-srcset");

        }

      });

      group.appendChild(slide);

    });

    track.replaceChildren(group);


    /* --------------------------------------------------------
       Duplicate gallery group
       -------------------------------------------------------- */

    const duplicate = group.cloneNode(true);

    duplicate.classList.add(
      "community-marquee-duplicate"
    );

    duplicate.setAttribute("aria-hidden", "true");

    duplicate.setAttribute("inert", "");

    $$("[id]", duplicate).forEach(function (element) {

      element.removeAttribute("id");

    });

    $$(
      "a, button, input, select, textarea, [tabindex]",
      duplicate
    ).forEach(function (element) {

      element.setAttribute("tabindex", "-1");

    });

    track.appendChild(duplicate);


    /* --------------------------------------------------------
       Constant circular animation speed
       -------------------------------------------------------- */

    function updateAnimation() {

      const distance =
        group.getBoundingClientRect().width;

      if (distance <= 0) {
        return;
      }

      const duration =

        distance / CONFIG.gallerySpeed;

      track.style.setProperty(

        "--marquee-distance",

        distance + "px"

      );

      track.style.setProperty(

        "--marquee-duration",

        duration + "s"

      );

    }

    updateAnimation();

    if ("ResizeObserver" in window) {

      const observer = new ResizeObserver(
        updateAnimation
      );

      observer.observe(group);

    } else {

      window.addEventListener(

        "resize",

        updateAnimation,

        { passive: true }

      );

    }


    /* --------------------------------------------------------
       Accessible pause and resume button
       -------------------------------------------------------- */

    const pauseButton =
      document.createElement("button");

    pauseButton.type = "button";

    pauseButton.className =
      "community-marquee-control";

    pauseButton.textContent = "Pause animation";

    pauseButton.setAttribute(

      "aria-pressed",

      "false"

    );

    gallery.appendChild(pauseButton);


    /* --------------------------------------------------------
       Gallery playback state
       -------------------------------------------------------- */

    let manuallyPaused = false;

    let outsideViewport = false;

    let keyboardFocused = false;


    function updatePlayback() {

      const reducedMotion =
        prefersReducedMotion();

      const paused =

        manuallyPaused ||

        outsideViewport ||

        keyboardFocused ||

        document.hidden ||

        reducedMotion;

      gallery.classList.toggle(

        "marquee-paused",

        paused

      );

      track.style.animationPlayState =

        paused ? "paused" : "running";

      pauseButton.textContent = manuallyPaused

        ? "Resume animation"

        : "Pause animation";

      pauseButton.setAttribute(

        "aria-pressed",

        String(manuallyPaused)

      );

      pauseButton.hidden = reducedMotion;

    }


    pauseButton.addEventListener(

      "click",

      function () {

        manuallyPaused = !manuallyPaused;

        updatePlayback();

      }

    );


    /* --------------------------------------------------------
       Pause outside viewport
       -------------------------------------------------------- */

    if ("IntersectionObserver" in window) {

      const observer = new IntersectionObserver(

        function (entries) {

          entries.forEach(function (entry) {

            outsideViewport = !entry.isIntersecting;

            updatePlayback();

          });

        },

        {

          threshold: 0.01

        }

      );

      observer.observe(gallery);

    }


    /* --------------------------------------------------------
       Keyboard interaction
       -------------------------------------------------------- */

    group.addEventListener(

      "focusin",

      function () {

        keyboardFocused = true;

        updatePlayback();

      }

    );

    group.addEventListener(

      "focusout",

      function (event) {

        keyboardFocused = group.contains(
          event.relatedTarget
        );

        updatePlayback();

      }

    );


    /* --------------------------------------------------------
       Browser visibility management
       -------------------------------------------------------- */

    document.addEventListener(

      "visibilitychange",

      updatePlayback

    );

    if (motionPreference.addEventListener) {

      motionPreference.addEventListener(

        "change",

        updatePlayback

      );

    }

    updatePlayback();

  }


  /* ==========================================================
     19. GENERIC SLIDERS
     ========================================================== */

  function initGenericSliders() {

    if (typeof window.Swiper !== "function") {
      return;
    }

    $$(".swiper-slider").forEach(function (slider) {

      if (

        slider.swiper ||

        slider.classList.contains("community-swiper") ||

        slider.closest(".community-swiper") ||

        slider.closest(".home-slider")

      ) {

        return;

      }

      const slideCount =
        $$(".swiper-slide", slider).length;

      if (slideCount < 2) {
        return;
      }

      const instance = new window.Swiper(

        slider,

        {

          slidesPerView: 1,

          spaceBetween: 20,

          loop: slideCount > 3,

          speed: prefersReducedMotion() ? 0 : 850,

          autoplay: prefersReducedMotion()

            ? false

            : {

                delay: 4500,

                disableOnInteraction: false,

                pauseOnMouseEnter: true

              },

          pagination: {

            el: $(".swiper-pagination", slider),

            clickable: true

          },

          navigation: {

            nextEl: $(".swiper-button-next", slider),

            prevEl: $(".swiper-button-prev", slider)

          },

          keyboard: {

            enabled: true,

            onlyInViewport: true

          },

          a11y: {

            enabled: true

          },

          breakpoints: {

            576: {

              slidesPerView: Math.min(2, slideCount)

            },

            992: {

              slidesPerView: Math.min(3, slideCount)

            }

          }

        }

      );

      managedSliders.push(instance);

    });

  }


  /* ==========================================================
     20. SLIDER PERFORMANCE MANAGEMENT
     ========================================================== */

  function initSliderPerformance() {

    const pausedBySystem = new WeakSet();

    function updateSliders() {

      managedSliders.forEach(function (slider) {

        if (

          slider.destroyed ||

          !slider.autoplay ||

          !slider.params.autoplay

        ) {

          return;

        }

        if (

          document.hidden ||

          prefersReducedMotion()

        ) {

          if (slider.autoplay.running) {

            pausedBySystem.add(slider);

            slider.autoplay.stop();

          }

        } else if (pausedBySystem.has(slider)) {

          pausedBySystem.delete(slider);

          slider.autoplay.start();

        }

      });

    }

    document.addEventListener(

      "visibilitychange",

      updateSliders

    );

    if (motionPreference.addEventListener) {

      motionPreference.addEventListener(

        "change",

        updateSliders

      );

    }

    updateSliders();

  }


  /* ==========================================================
     21. INTELLIGENT NUMERICAL COUNTERS

     Preserves:
     - Leading zeros
     - Infinity symbols
     - Percentages
     - Plus signs
     - Bengal 2047 vision year
     ========================================================== */

  function initCounters() {

    const counters = $$(

      ".counter, .fact-number, [data-counter]"

    );

    if (!counters.length) {
      return;
    }

    function animateCounter(element) {

      if (
        element.dataset.counterComplete === "true"
      ) {

        return;

      }

      element.dataset.counterComplete = "true";

      element.classList.add("counter-complete");

      const originalText =
        element.textContent.trim();

      const configuredValue =
        element.getAttribute("data-counter");

      const configuredSuffix =
        element.getAttribute("data-suffix");

      const rawValue = configuredValue !== null

        ? configuredValue.trim()

        : originalText;

      const match = rawValue.match(

        /^(\d[\d,]*)(\.\d+)?([+%]?)$/

      );

      if (!match) {
        return;
      }

      const numericText =
        match[1].replace(/,/g, "");

      const target = Number(

        numericText + (match[2] || "")

      );

      if (!Number.isFinite(target)) {
        return;
      }

      const suffix = configuredSuffix !== null

        ? configuredSuffix

        : match[3] || "";

      const decimalPlaces = match[2]

        ? match[2].length - 1

        : 0;

      const hasLeadingZero =
        /^0\d/.test(numericText);

      const minimumDigits = hasLeadingZero

        ? numericText.length

        : 1;


      /* Preserve static vision year */

      if (

        target === 2047 ||

        element.hasAttribute("data-static")

      ) {

        return;

      }


      function formatValue(value) {

        if (decimalPlaces > 0) {

          return value.toFixed(decimalPlaces) +
            suffix;

        }

        const integer = Math.floor(value);

        if (hasLeadingZero) {

          return String(integer).padStart(

            minimumDigits,

            "0"

          ) + suffix;

        }

        return integer.toLocaleString("en-IN") +
          suffix;

      }

      const finalValue =

        configuredValue === null &&

        configuredSuffix === null

          ? originalText

          : formatValue(target);

      if (prefersReducedMotion()) {

        element.textContent = finalValue;

        return;

      }

      const startTime = performance.now();

      function update(currentTime) {

        if (prefersReducedMotion()) {

          element.textContent = finalValue;

          return;

        }

        const progress = clamp(

          (currentTime - startTime) /

          CONFIG.counterDuration,

          0,

          1

        );

        const eased = easeOutCubic(progress);

        element.textContent = formatValue(

          target * eased

        );

        if (progress < 1) {

          window.requestAnimationFrame(update);

        } else {

          element.textContent = finalValue;

        }

      }

      window.requestAnimationFrame(update);

    }

    if ("IntersectionObserver" in window) {

      const observer = new IntersectionObserver(

        function (entries) {

          entries.forEach(function (entry) {

            if (!entry.isIntersecting) {
              return;
            }

            animateCounter(entry.target);

            observer.unobserve(entry.target);

          });

        },

        {

          threshold: 0.35

        }

      );

      counters.forEach(function (counter) {

        observer.observe(counter);

      });

    } else {

      counters.forEach(animateCounter);

    }

  }


  /* ==========================================================
     22. PREMIUM IMAGE HOVER INTERACTIONS
     ========================================================== */

  function initImageHover() {

    const elements = $$(

      ".image-hover, .boichitro-team-card"

    );

    elements.forEach(function (element) {

      element.addEventListener(

        "pointerenter",

        function (event) {

          if (

            event.pointerType === "touch" ||

            prefersReducedMotion()

          ) {

            return;

          }

          element.classList.add("is-hovered");

        }

      );

      element.addEventListener(

        "pointerleave",

        function () {

          element.classList.remove("is-hovered");

        }

      );

      element.addEventListener(

        "focusin",

        function () {

          element.classList.add("is-hovered");

        }

      );

      element.addEventListener(

        "focusout",

        function (event) {

          if (
            !element.contains(event.relatedTarget)
          ) {

            element.classList.remove("is-hovered");

          }

        }

      );

    });

  }


  /* ==========================================================
     23. SUBTLE BUTTON PRESS FEEDBACK
     ========================================================== */

  function initButtonFeedback() {

    document.addEventListener(

      "pointerdown",

      function (event) {

        if (

          event.button !== 0 ||

          prefersReducedMotion()

        ) {

          return;

        }

        const button = event.target.closest(

          ".btn-bwa, " +

          ".footer-cta-button, " +

          ".community-marquee-control"

        );

        if (

          !button ||

          button.disabled ||

          button.getAttribute("aria-disabled") === "true"

        ) {

          return;

        }

        animateElement(

          button,

          [

            {

              transform: "scale(1)"

            },

            {

              transform: "scale(0.975)",

              offset: 0.45

            },

            {

              transform: "scale(1)"

            }

          ],

          {

            duration: 280

          }

        );

      }

    );

  }


  /* ==========================================================
     24. FEATURED INITIATIVE ANIMATION

     Bengal 2047
     ========================================================== */

  function initFeaturedInitiative() {

    if (

      prefersReducedMotion() ||

      !("IntersectionObserver" in window)

    ) {

      return;

    }

    const features = $$(".initiative-feature");

    features.forEach(function (feature) {

      const image = $(

        ".initiative-feature-image",

        feature

      );

      const content = $(

        ".initiative-feature-content",

        feature

      );

      if (!image || !content) {
        return;
      }

      const observer = new IntersectionObserver(

        function (entries) {

          entries.forEach(function (entry) {

            if (!entry.isIntersecting) {
              return;
            }

            animateElement(

              image,

              [

                {

                  opacity: 0.5

                },

                {

                  opacity: 1

                }

              ],

              {

                duration: 1300

              }

            );

            const elements = $$(

              ".eyebrow, h3, .initiative-tagline, .initiative-meta",

              content

            );

            elements.forEach(function (element, index) {

              if (

                element.classList.contains("reveal") ||

                element.closest("[data-aos]")

              ) {

                return;

              }

              animateElement(

                element,

                [

                  {

                    opacity: 0.35,

                    transform: "translate3d(0, 14px, 0)"

                  },

                  {

                    opacity: 1,

                    transform: "translate3d(0, 0, 0)"

                  }

                ],

                {

                  duration: 900,

                  delay: index * 100,

                  fill: "backwards"

                }

              );

            });

            observer.disconnect();

          });

        },

        {

          threshold: 0.05

        }

      );

      observer.observe(feature);

    });

  }


  /* ==========================================================
     25. PREMIUM BACK TO TOP BUTTON
     ========================================================== */

  function initBackToTop() {

    let button = $(".back-to-top");

    if (!button) {

      button = document.createElement("button");

      button.type = "button";

      button.className = "back-to-top";

      button.setAttribute(

        "aria-label",

        "Back to top"

      );

      button.title = "Back to top";

      button.textContent = "↑";

      Object.assign(button.style, {

        position: "fixed",

        right: "20px",

        bottom: "24px",

        width: "46px",

        height: "46px",

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        background: "#183c2b",

        color: "#ffffff",

        border: "1px solid rgba(255,255,255,0.2)",

        borderRadius: "50%",

        fontSize: "23px",

        lineHeight: "1",

        cursor: "pointer",

        boxShadow: "0 8px 25px rgba(16,41,30,0.18)",

        zIndex: "1020",

        opacity: "0",

        visibility: "hidden",

        pointerEvents: "none",

        transition:

          "opacity 350ms ease, " +

          "visibility 350ms ease, " +

          "transform 450ms ease"

      });

      document.body.appendChild(button);

    }

    if (!button.hasAttribute("aria-label")) {

      button.setAttribute(

        "aria-label",

        "Back to top"

      );

    }

    let previousVisibility = null;

    registerScrollCallback(function (state) {

      const visible =

        state.scrollY > CONFIG.backToTopThreshold;

      if (visible === previousVisibility) {
        return;
      }

      button.classList.toggle("show", visible);

      button.style.opacity = visible ? "1" : "0";

      button.style.visibility = visible

        ? "visible"

        : "hidden";

      button.style.pointerEvents = visible

        ? "auto"

        : "none";

      button.style.transform = visible

        ? "translateY(0)"

        : "translateY(12px)";

      button.style.transitionDuration =

        prefersReducedMotion() ? "0ms" : "";

      button.tabIndex = visible ? 0 : -1;

      previousVisibility = visible;

    });

    button.addEventListener(

      "click",

      function (event) {

        event.preventDefault();

        smoothScrollTo(

          0,

          900,

          function () {

            const target = $(".hero") || $("main");

            if (target) {

              focusAnchorTarget(target);

            }

          }

        );

      }

    );

  }


  /* ==========================================================
     26. LAZY IMAGE LOADING
     ========================================================== */

  function initLazyImages() {

    const images = $$(

      "img[data-src], img[data-srcset]"

    );

    if (!images.length) {
      return;
    }

    function loadImage(image) {

      const source =
        image.getAttribute("data-src");

      const sourceSet =
        image.getAttribute("data-srcset");

      if (sourceSet) {

        image.srcset = sourceSet;

        image.removeAttribute("data-srcset");

      }

      if (source) {

        image.src = source;

        image.removeAttribute("data-src");

      }

      image.decoding = "async";

    }

    if (!("IntersectionObserver" in window)) {

      images.forEach(loadImage);

      return;

    }

    const observer = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (!entry.isIntersecting) {
            return;
          }

          loadImage(entry.target);

          observer.unobserve(entry.target);

        });

      },

      {

        rootMargin: "250px 0px"

      }

    );

    images.forEach(function (image) {

      observer.observe(image);

    });

  }


  /* ==========================================================
     27. IMAGE ERROR HANDLING

     No external placeholder services.
     ========================================================== */

  function initImageErrorHandling() {

    $$("main img").forEach(function (image) {

      function handleError() {

        image.classList.add("image-load-error");

        const parent = image.parentElement;

        if (parent) {

          parent.classList.add("image-unavailable");

        }

      }

      function handleLoad() {

        image.classList.remove("image-load-error");

        if (image.parentElement) {

          image.parentElement.classList.remove(
            "image-unavailable"
          );

        }

      }

      image.addEventListener(

        "error",

        handleError

      );

      image.addEventListener(

        "load",

        handleLoad

      );

      if (

        image.complete &&

        image.naturalWidth === 0 &&

        image.getAttribute("src") &&

        !image.hasAttribute("data-src")

      ) {

        handleError();

      }

    });

  }


  /* ==========================================================
     28. EXISTING ANIMATION LIBRARY SUPPORT

     Optional support for existing AOS dependency.
     ========================================================== */

  function initAOS() {

    if (

      typeof window.AOS === "undefined" ||

      typeof window.AOS.init !== "function" ||

      !$("[data-aos]")

    ) {

      return;

    }

    window.AOS.init({

      duration: 950,

      easing: "ease-out-cubic",

      once: true,

      offset: 70,

      disable: function () {

        return prefersReducedMotion();

      }

    });

  }


  /* ==========================================================
     29. ESCAPE KEY SUPPORT
     ========================================================== */

  function initEscapeKey() {

    document.addEventListener(

      "keydown",

      function (event) {

        if (event.key !== "Escape") {
          return;
        }

        cancelSmoothScroll();

        closeMobileNavigation();

        $$(".search-popup").forEach(function (popup) {

          popup.classList.remove("is-visible");

        });

      }

    );

  }


  /* ==========================================================
     30. EXTERNAL LINK SECURITY
     ========================================================== */

  function initExternalLinks() {

    $$('a[target="_blank"]').forEach(function (link) {

      link.relList.add(

        "noopener",

        "noreferrer"

      );

    });

  }


  /* ==========================================================
     31. AUTOMATIC COPYRIGHT YEAR
     ========================================================== */

  function initFooterYear() {

    const year = new Date().getFullYear();

    $$(

      ".current-year, #current-year, #currentYear"

    ).forEach(function (element) {

      element.textContent = String(year);

    });

  }


  /* ==========================================================
     32. OFFICIAL DEVELOPER ATTRIBUTION

     Custom Website Development: FrostyFalcon
     ========================================================== */

  function initDeveloperCredit() {

    const credits = $$(".footer-credit");

    credits.forEach(function (credit) {

      const link = document.createElement("a");

      link.href = CONFIG.developerURL;

      link.target = "_blank";

      link.rel = "noopener noreferrer";

      link.textContent = CONFIG.developer;

      link.setAttribute(

        "aria-label",

        "FrostyFalcon — Website developer profile"

      );

      const wrapper = document.createElement("span");

      wrapper.appendChild(link);

      credit.replaceChildren(

        document.createTextNode(

          "Designed & Developed by "

        ),

        wrapper

      );

    });


    /* Developer metadata */

    let developerMeta = $(

      'meta[name="developer"]'

    );

    if (!developerMeta) {

      developerMeta =
        document.createElement("meta");

      developerMeta.name = "developer";

      document.head.appendChild(developerMeta);

    }

    developerMeta.content = CONFIG.developer;

  }


  /* ==========================================================
     33. DEVELOPER CONSOLE SIGNATURE
     ========================================================== */

  function initDeveloperSignature() {

    console.info(

      "%c BOICHITRO WELFARE ASSOCIATION ",

      "background:#183c2b;" +

      "color:#ffffff;" +

      "font-size:14px;" +

      "font-weight:700;" +

      "padding:12px 18px;"

    );

    console.info(

      "%c Custom Website Development — FrostyFalcon ",

      "color:#e67e22;" +

      "font-size:12px;" +

      "font-weight:600;"

    );

    console.info(

      CONFIG.developerURL

    );

  }


  /* ==========================================================
     34. REDUCED MOTION MANAGEMENT
     ========================================================== */

  function initMotionPreferences() {

    function updateMotionPreference() {

      if (!prefersReducedMotion()) {

        requestScrollUpdate();

        return;

      }

      cancelSmoothScroll();

      $$(".reveal").forEach(function (element) {

        element.classList.add(

          "is-visible",

          "visible"

        );

        element.style.transitionDelay = "0ms";

      });

      managedAnimations.forEach(function (animation) {

        animation.cancel();

      });

      managedAnimations.clear();

      requestScrollUpdate();

    }

    if (motionPreference.addEventListener) {

      motionPreference.addEventListener(

        "change",

        updateMotionPreference

      );

    }

    updateMotionPreference();

  }


  /* ==========================================================
     35. FINAL PAGE LOAD
     ========================================================== */

  function initFinalPageLoad() {

    function completePageLoad() {

      document.body.classList.add("fully-loaded");

      hideSiteLoader();

      requestScrollUpdate();

    }

    if (document.readyState === "complete") {

      completePageLoad();

    } else {

      window.addEventListener(

        "load",

        completePageLoad,

        { once: true }

      );

    }

  }


  /* ==========================================================
     36. MAIN WEBSITE INITIALIZATION

     Components are initialized independently.
     One component failure does not prevent other modules.
     ========================================================== */

  function initializeWebsite() {


    /* --------------------------------------------------------
       Core foundation
       -------------------------------------------------------- */

    initializeComponent(

      "Luxury mist navigation",

      initNavbar

    );

    initializeComponent(

      "Page loader",

      initLoader

    );

    initializeComponent(

      "Scroll engine",

      initScrollEngine

    );


    /* --------------------------------------------------------
       Navigation
       -------------------------------------------------------- */

    initializeComponent(

      "Mobile navigation",

      initMobileNavigation

    );

    initializeComponent(

      "Smooth scrolling",

      initSmoothScroll

    );

    initializeComponent(

      "Active navigation",

      initActiveNavigation

    );

    initializeComponent(

      "Scroll progress",

      initScrollProgress

    );


    /* --------------------------------------------------------
       Hero animations
       -------------------------------------------------------- */

    initializeComponent(

      "Hero entrance",

      initHeroEntrance

    );

    initializeComponent(

      "Hero parallax",

      initHeroParallax

    );


    /* --------------------------------------------------------
       Sliders and gallery
       -------------------------------------------------------- */

    initializeComponent(

      "Hero slider",

      initHeroSlider

    );

    initializeComponent(

      "Community gallery",

      initCommunitySlider

    );

    initializeComponent(

      "Generic sliders",

      initGenericSliders

    );

    initializeComponent(

      "Slider performance",

      initSliderPerformance

    );


    /* --------------------------------------------------------
       Premium scroll animations
       -------------------------------------------------------- */

    initializeComponent(

      "Card stagger",

      initCardStagger

    );

    initializeComponent(

      "Scroll reveal",

      initRevealAnimation

    );

    initializeComponent(

      "Section animations",

      initSectionAnimations

    );

    initializeComponent(

      "Image entrance",

      initImageEntrance

    );

    initializeComponent(

      "Featured initiative",

      initFeaturedInitiative

    );

    initializeComponent(

      "Counters",

      initCounters

    );

    initializeComponent(

      "Image hover",

      initImageHover

    );

    initializeComponent(

      "Button feedback",

      initButtonFeedback

    );

    initializeComponent(

      "Existing animation library",

      initAOS

    );


    /* --------------------------------------------------------
       Image management
       -------------------------------------------------------- */

    initializeComponent(

      "Lazy images",

      initLazyImages

    );

    initializeComponent(

      "Image error handling",

      initImageErrorHandling

    );


    /* --------------------------------------------------------
       Website utilities
       -------------------------------------------------------- */

    initializeComponent(

      "Back to top",

      initBackToTop

    );

    initializeComponent(

      "Escape key",

      initEscapeKey

    );

    initializeComponent(

      "Copyright year",

      initFooterYear

    );

    initializeComponent(

      "Developer attribution",

      initDeveloperCredit

    );

    initializeComponent(

      "External links",

      initExternalLinks

    );

    initializeComponent(

      "Motion preferences",

      initMotionPreferences

    );

    initializeComponent(

      "Developer signature",

      initDeveloperSignature

    );


    /* --------------------------------------------------------
       Contact module
       -------------------------------------------------------- */

    initializeComponent(

      "Contact form",

      initContactForm

    );


    /* --------------------------------------------------------
       Final website state
       -------------------------------------------------------- */

    initializeComponent(

      "Final page load",

      initFinalPageLoad

    );

  }


  /* ==========================================================
     37. WEBSITE STARTUP
     ========================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeWebsite,

      { once: true }

    );

  } else {

    Promise.resolve().then(initializeWebsite);

  }


  /* ==========================================================

     RESERVED CONTACT FORM INTEGRATION

     BOICHITRO WELFARE ASSOCIATION

     Developer: FrostyFalcon

     This module is intentionally placed at the end of
     the JavaScript file for future backend integration.

     CURRENT STATUS:

     Front-end validation: Enabled
     Backend integration: Disabled
     Data transmission: Disabled
     Fake success messages: Disabled
     Visitor information storage: Disabled

     ========================================================== */


  /* ==========================================================
     38. CONTACT FORM CONFIGURATION
     ========================================================== */

  const CONTACT_CONFIG = {

    enabled: false,

    endpoint: "",

    method: "POST",

    timeout: 15000,

    unavailableMessage:

      "Our online contact service is not yet available. " +

      "Please use the email address listed on this page.",

    successMessage:

      "Thank you for contacting Boichitro Welfare Association. " +

      "Your message has been submitted successfully.",

    errorMessage:

      "We could not send your message. " +

      "Please try again later."

  };


  /* ==========================================================
     39. CONTACT FORM MESSAGE SYSTEM
     ========================================================== */

  function showFormMessage(

    form,

    message,

    type = "error"

  ) {

    let messageBox = $(

      ".form-message, " +

      ".form-note, " +

      "#formMessage, " +

      "#form-message",

      form

    );

    if (!messageBox) {

      messageBox = document.createElement("div");

      messageBox.className = "form-message";

      form.appendChild(messageBox);

    }

    messageBox.classList.remove(

      "success",

      "error",

      "info"

    );

    messageBox.classList.add(type);

    messageBox.setAttribute(

      "role",

      "status"

    );

    messageBox.setAttribute(

      "aria-live",

      "polite"

    );

    messageBox.textContent = message;

    messageBox.hidden = false;

    messageBox.style.display = "block";

    messageBox.style.opacity = "1";

    messageBox.style.marginTop = "15px";

    messageBox.style.lineHeight = "1.6";

    messageBox.style.color =

      type === "success"

        ? "#183c2b"

        : type === "info"

          ? "#ad4d08"

          : "#b42318";

    animateElement(

      messageBox,

      [

        {

          opacity: 0,

          transform: "translate3d(0, 5px, 0)"

        },

        {

          opacity: 1,

          transform: "translate3d(0, 0, 0)"

        }

      ],

      {

        duration: 350

      }

    );

  }


  /* ==========================================================
     40. CONTACT FORM VALIDATION
     ========================================================== */

  function validateContactForm(form) {

    if (!form.checkValidity()) {

      form.reportValidity();

      return {

        valid: false,

        message: "Please complete all required fields."

      };

    }

    const nameField = $(

      '[name="name"]',

      form

    );

    const emailField = $(

      '[name="email"]',

      form

    );

    const messageField = $(

      '[name="message"]',

      form

    );

    const name = nameField

      ? nameField.value.trim()

      : "";

    const email = emailField

      ? emailField.value.trim()

      : "";

    const message = messageField

      ? messageField.value.trim()

      : "";

    if (!name || !email || !message) {

      return {

        valid: false,

        message: "Please fill in all required fields."

      };

    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

      return {

        valid: false,

        message: "Please enter a valid email address."

      };

    }

    if (name.length > 120) {

      return {

        valid: false,

        message: "Please enter a shorter name."

      };

    }

    if (email.length > 254) {

      return {

        valid: false,

        message: "Please enter a valid email address."

      };

    }

    if (message.length > 3000) {

      return {

        valid: false,

        message:

          "Please keep your message within 3000 characters."

      };

    }

    return {

      valid: true

    };

  }


  /* ==========================================================
     41. CONTACT FORM SUBMISSION

     Future backend integration.
     Do not enable until the endpoint is configured,
     secured and tested.
     ========================================================== */

  function initContactForm() {

    const forms = $$(

      "form#contactForm, " +

      "form#contact-form"

    );

    if (!forms.length) {
      return;
    }

    forms.forEach(function (form) {

      if (
        form.dataset.contactInitialized === "true"
      ) {

        return;

      }

      form.dataset.contactInitialized = "true";

      let submitting = false;

      form.addEventListener(

        "submit",

        async function (event) {

          event.preventDefault();

          if (submitting) {
            return;
          }


          /* --------------------------------------------------
             Front-end validation
             -------------------------------------------------- */

          const validation =
            validateContactForm(form);

          if (!validation.valid) {

            showFormMessage(

              form,

              validation.message,

              "error"

            );

            return;

          }


          /* --------------------------------------------------
             Backend currently disabled
             -------------------------------------------------- */

          if (

            !CONTACT_CONFIG.enabled ||

            !CONTACT_CONFIG.endpoint

          ) {

            showFormMessage(

              form,

              CONTACT_CONFIG.unavailableMessage,

              "info"

            );

            return;

          }


          /* --------------------------------------------------
             Future API submission
             -------------------------------------------------- */

          const button = $(

            'button[type="submit"], ' +

            'input[type="submit"]',

            form

          );

          const isInput = button &&

            button.tagName === "INPUT";

          const originalContent = button

            ? isInput

              ? button.value

              : button.innerHTML

            : "";

          const originalDisabledState = button

            ? button.disabled

            : false;

          const formData = new FormData(form);

          submitting = true;

          form.setAttribute("aria-busy", "true");

          if (button) {

            button.disabled = true;

            if (isInput) {

              button.value = "Sending...";

            } else {

              button.textContent = "Sending...";

            }

          }

          const controller = new AbortController();

          const timeout = window.setTimeout(

            function () {

              controller.abort();

            },

            CONTACT_CONFIG.timeout

          );

          try {

            const response = await fetch(

              CONTACT_CONFIG.endpoint,

              {

                method: CONTACT_CONFIG.method,

                body: formData,

                signal: controller.signal,

                credentials: "same-origin",

                headers: {

                  Accept: "application/json"

                }

              }

            );

            if (!response.ok) {

              throw new Error(

                "Contact request failed."

              );

            }

            const result = await response.json();

            if (!result || result.success !== true) {

              throw new Error(

                "Contact submission not confirmed."

              );

            }

            showFormMessage(

              form,

              CONTACT_CONFIG.successMessage,

              "success"

            );

            form.reset();

          } catch (error) {

            showFormMessage(

              form,

              CONTACT_CONFIG.errorMessage,

              "error"

            );

          } finally {

            window.clearTimeout(timeout);

            submitting = false;

            form.removeAttribute("aria-busy");

            if (button) {

              button.disabled = originalDisabledState;

              if (isInput) {

                button.value = originalContent;

              } else {

                button.innerHTML = originalContent;

              }

            }

          }

        }

      );

    });

  }


  /* ==========================================================

     END OF SCRIPT.JS

     BOICHITRO WELFARE ASSOCIATION
     OFFICIAL WEBSITE — 2026

     Custom Website Development & Maintenance

     FrostyFalcon

     Developer Profile:
     https://www.linkedin.com/in/gourab-karmakar-629895323/

     ========================================================== */

})();