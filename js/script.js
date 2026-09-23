/* =========================================================
   BOICHITRO WELFARE ASSOCIATION
   Main JavaScript
   ========================================================= */


/* =========================================================
   SITE LOADER
   ========================================================= */

(function () {

  function hideSiteLoader() {

    const loader = document.querySelector(".site-loader");

    if (!loader) {
      return;
    }

    loader.classList.add("loaded");

    setTimeout(function () {
      loader.remove();
    }, 600);

  }


  /* Hide loader when the page is ready */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      hideSiteLoader
    );

  } else {

    hideSiteLoader();

  }


  /* Safety fallback */

  window.addEventListener(
    "load",
    hideSiteLoader
  );

})();


/* =========================================================
   MAIN SITE JAVASCRIPT
   ========================================================= */

(function ($) {

  "use strict";


  /* =========================================================
     GLOBAL SETTINGS
     ========================================================= */

  var $window = $(window);
  var $document = $(document);


  /* =========================================================
     PAGE LOADER
     ========================================================= */

  var initLoader = function () {

    var $loader = $(".site-loader, .preloader");

    if (!$loader.length) {
      return;
    }


    /* Hide loader when page is fully loaded */

    $window.on("load", function () {

      setTimeout(function () {

        $loader.addClass("loaded");
        $("body").addClass("page-loaded");

      }, 300);

    });


    /*
     * Safety fallback.
     * Prevents the loader from staying forever
     * if an external resource fails to load.
     */

    setTimeout(function () {

      $loader.addClass("loaded");
      $("body").addClass("page-loaded");

    }, 5000);

  };


  /* =========================================================
     NAVBAR SCROLL EFFECT
     
     SAME NAVBAR FUNCTION USED BY HOMEPAGE
     AND INITIATIVES PAGE
     ========================================================= */

  var initNavbar = function () {

    var $navbar = $(".site-nav, .navbar");

    if (!$navbar.length) {
      return;
    }


    var updateNavbar = function () {

      /*
       * At the top of the hero:
       * transparent navbar
       *
       * After 60px:
       * white/translucent navbar
       */

      if ($window.scrollTop() > 60) {

        $navbar.addClass("scrolled");

      } else {

        $navbar.removeClass("scrolled");

      }

    };


    /* Run immediately */

    updateNavbar();


    /* Update while scrolling */

    $window.on(
      "scroll",
      updateNavbar
    );

  };


  /* =========================================================
     MOBILE NAVIGATION
     ========================================================= */

  var initMobileNavigation = function () {

    var $navLinks = $(".navbar .nav-link");

    if (!$navLinks.length) {
      return;
    }


    $navLinks.on("click", function () {

      var navbarCollapse =
        document.querySelector(".navbar-collapse");


      if (
        navbarCollapse &&
        navbarCollapse.classList.contains("show")
      ) {

        if (
          typeof bootstrap !== "undefined" &&
          bootstrap.Collapse
        ) {

          var bsCollapse =
            bootstrap.Collapse.getInstance(
              navbarCollapse
            );

          if (bsCollapse) {
            bsCollapse.hide();
          }

        }

      }

    });

  };


  /* =========================================================
     SMOOTH ANCHOR SCROLLING
     ========================================================= */

  var initSmoothScroll = function () {

    $('a[href^="#"]').on("click", function (e) {

      var target = $(this).attr("href");


      if (
        !target ||
        target === "#" ||
        !$(target).length
      ) {
        return;
      }


      e.preventDefault();


      var navbarHeight =
        $(".site-nav, .navbar").outerHeight() || 0;


      var targetPosition =
        $(target).offset().top -
        navbarHeight;


      $("html, body").animate(
        {
          scrollTop: targetPosition
        },
        700
      );

    });

  };


  /* =========================================================
     ACTIVE NAVIGATION LINK
     ========================================================= */

  var initActiveNavigation = function () {

    var $sections = $("section[id]");
    var $navLinks = $(".navbar .nav-link");


    if (
      !$sections.length ||
      !$navLinks.length
    ) {
      return;
    }


    var updateActiveLink = function () {

      var scrollPosition =
        $window.scrollTop() +
        ($(".site-nav, .navbar").outerHeight() || 0) +
        120;


      $sections.each(function () {

        var $section = $(this);

        var sectionTop =
          $section.offset().top;

        var sectionBottom =
          sectionTop +
          $section.outerHeight();

        var sectionId =
          $section.attr("id");


        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionBottom
        ) {

          $navLinks.removeClass("active");


          $navLinks
            .filter(
              '[href="#' +
              sectionId +
              '"]'
            )
            .addClass("active");

        }

      });

    };


    updateActiveLink();


    $window.on(
      "scroll",
      updateActiveLink
    );

  };


  /* =========================================================
     HERO SLIDER
     ========================================================= */

  var initHeroSlider = function () {

    var heroSlider =
      document.querySelector(
        ".home-slider .swiper"
      );


    if (
      !heroSlider ||
      typeof Swiper === "undefined"
    ) {
      return;
    }


    new Swiper(heroSlider, {

      slidesPerView: 1,

      loop: true,

      speed: 900,

      effect: "fade",

      fadeEffect: {
        crossFade: true
      },

      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },

      navigation: {
        nextEl:
          ".home-slider .icon-arrow-right",

        prevEl:
          ".home-slider .icon-arrow-left"
      },

      keyboard: {
        enabled: true
      },

      accessibility: {
        enabled: true
      }

    });

  };


  /* =========================================================
     COMMUNITY GALLERY SLIDER
     ========================================================= */

  var initCommunitySlider = function () {

    var gallerySlider =
      document.querySelector(
        ".community-swiper"
      );


    if (
      !gallerySlider ||
      typeof Swiper === "undefined"
    ) {
      return;
    }


    new Swiper(gallerySlider, {

      slidesPerView: 1.2,

      spaceBetween: 18,

      loop: true,

      speed: 800,

      grabCursor: true,

      autoplay: {
        delay: 4000,
        disableOnInteraction: false
      },

      pagination: {
        el:
          ".community-swiper .swiper-pagination",

        clickable: true
      },

      navigation: {
        nextEl:
          ".community-swiper .swiper-button-next",

        prevEl:
          ".community-swiper .swiper-button-prev"
      },

      breakpoints: {

        576: {
          slidesPerView: 2,
          spaceBetween: 20
        },

        768: {
          slidesPerView: 2.5,
          spaceBetween: 24
        },

        992: {
          slidesPerView: 3,
          spaceBetween: 28
        },

        1200: {
          slidesPerView: 3.5,
          spaceBetween: 30
        }

      },

      keyboard: {
        enabled: true
      },

      accessibility: {
        enabled: true
      }

    });

  };


  /* =========================================================
     GENERIC SWIPER
     ========================================================= */

  var initGenericSliders = function () {

    if (typeof Swiper === "undefined") {
      return;
    }


    $(".swiper-slider").each(function () {

      var slider = this;


      /*
       * Prevent duplicate initialization
       * of the main website sliders.
       */

      if (
        slider.classList.contains(
          "community-swiper"
        ) ||
        slider.closest(".home-slider")
      ) {
        return;
      }


      new Swiper(slider, {

        slidesPerView: 1,

        spaceBetween: 20,

        loop: true,

        speed: 700,

        autoplay: {
          delay: 4500,
          disableOnInteraction: false
        },

        pagination: {
          el:
            slider.querySelector(
              ".swiper-pagination"
            ),

          clickable: true
        },

        navigation: {
          nextEl:
            slider.querySelector(
              ".swiper-button-next"
            ),

          prevEl:
            slider.querySelector(
              ".swiper-button-prev"
            )
        },

        breakpoints: {

          576: {
            slidesPerView: 2
          },

          992: {
            slidesPerView: 3
          }

        }

      });

    });

  };


  /* =========================================================
     SCROLL REVEAL ANIMATION
     ========================================================= */

  var initRevealAnimation = function () {

    var $revealElements =
      $(".reveal");


    if (!$revealElements.length) {
      return;
    }


    /*
     * Disable animation when the user
     * prefers reduced motion.
     */

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {

      $revealElements.addClass(
        "is-visible"
      );

      return;

    }


    /*
     * Modern browser observer.
     */

    if (
      "IntersectionObserver" in window
    ) {

      var observer =
        new IntersectionObserver(
          function (
            entries,
            observer
          ) {

            entries.forEach(
              function (entry) {

                if (
                  entry.isIntersecting
                ) {

                  $(entry.target)
                    .addClass(
                      "is-visible"
                    );


                  observer.unobserve(
                    entry.target
                  );

                }

              }
            );

          },
          {
            threshold: 0.12,

            rootMargin:
              "0px 0px -40px 0px"
          }
        );


      $revealElements.each(
        function () {

          observer.observe(this);

        }
      );

    } else {

      $revealElements.addClass(
        "is-visible"
      );

    }

  };


  /* =========================================================
     QUICK FACTS COUNTERS
     ========================================================= */

  var initCounters = function () {

    var $counters = $(
      ".counter, " +
      ".fact-number, " +
      "[data-counter]"
    );


    if (!$counters.length) {
      return;
    }


    /*
     * Reduced motion mode.
     */

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {

      $counters.each(
        function () {

          var value =
            $(this).attr(
              "data-counter"
            ) ||
            $(this).text();

          var suffix =
            $(this).attr(
              "data-suffix"
            ) || "";

          $(this).text(
            value + suffix
          );

        }
      );

      return;

    }


    /* Counter animation */

    var animateCounter =
      function (element) {

        var $element =
          $(element);


        if (
          $element.hasClass(
            "counter-complete"
          )
        ) {
          return;
        }


        $element.addClass(
          "counter-complete"
        );


        var target =
          parseInt(
            $element.attr(
              "data-counter"
            ) ||
            $element
              .text()
              .replace(
                /\D/g,
                ""
              ),
            10
          ) || 0;


        var suffix =
          $element.attr(
            "data-suffix"
          ) || "";


        var duration = 1800;

        var startTime = null;


        var updateCounter =
          function (currentTime) {

            if (!startTime) {
              startTime =
                currentTime;
            }


            var progress =
              Math.min(
                (
                  currentTime -
                  startTime
                ) /
                duration,
                1
              );


            var eased =
              1 -
              Math.pow(
                1 - progress,
                3
              );


            var currentValue =
              Math.floor(
                target * eased
              );


            $element.text(
              currentValue
                .toLocaleString() +
              suffix
            );


            if (
              progress < 1
            ) {

              requestAnimationFrame(
                updateCounter
              );

            } else {

              $element.text(
                target
                  .toLocaleString() +
                suffix
              );

            }

          };


        requestAnimationFrame(
          updateCounter
        );

      };


    /*
     * Trigger counters when visible.
     */

    if (
      "IntersectionObserver" in window
    ) {

      var observer =
        new IntersectionObserver(
          function (entries) {

            entries.forEach(
              function (entry) {

                if (
                  entry.isIntersecting
                ) {

                  animateCounter(
                    entry.target
                  );


                  observer.unobserve(
                    entry.target
                  );

                }

              }
            );

          },
          {
            threshold: 0.5
          }
        );


      $counters.each(
        function () {

          observer.observe(this);

        }
      );

    } else {

      $counters.each(
        function () {

          animateCounter(this);

        }
      );

    }

  };


  /* =========================================================
     IMAGE HOVER EFFECT
     ========================================================= */

  var initImageHover = function () {

    var $elements = $(
      ".image-hover, " +
      ".boichitro-team-card"
    );


    if (!$elements.length) {
      return;
    }


    $elements.on(
      "mouseenter",
      function () {

        $(this).addClass(
          "is-hovered"
        );

      }
    );


    $elements.on(
      "mouseleave",
      function () {

        $(this).removeClass(
          "is-hovered"
        );

      }
    );

  };


  /* =========================================================
     CONTACT FORM
     ========================================================= */

  var initContactForm = function () {

    var $form =
      $("#contact-form");


    if (!$form.length) {
      return;
    }


    $form.on(
      "submit",
      function (e) {

        e.preventDefault();


        var $button =
          $form.find(
            'button[type="submit"], ' +
            'input[type="submit"]'
          );


        var originalText =
          $button.is("input")
            ? $button.val()
            : $button.text();


        var name =
          $.trim(
            $form
              .find(
                '[name="name"]'
              )
              .val() || ""
          );


        var email =
          $.trim(
            $form
              .find(
                '[name="email"]'
              )
              .val() || ""
          );


        var message =
          $.trim(
            $form
              .find(
                '[name="message"]'
              )
              .val() || ""
          );


        /* Required field validation */

        if (
          !name ||
          !email ||
          !message
        ) {

          showFormMessage(
            $form,
            "Please fill in all required fields.",
            "error"
          );

          return;

        }


        /* Email validation */

        var emailPattern =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
          !emailPattern.test(email)
        ) {

          showFormMessage(
            $form,
            "Please enter a valid email address.",
            "error"
          );

          return;

        }


        /* Button loading state */

        $button.prop(
          "disabled",
          true
        );


        if ($button.is("input")) {

          $button.val(
            "Sending..."
          );

        } else {

          $button.text(
            "Sending..."
          );

        }


        /*
         * Temporary front-end success state.
         *
         * Connect this form to your backend
         * when the contact API is ready.
         */

        setTimeout(
          function () {

            showFormMessage(
              $form,
              "Thank you. Your message has been received.",
              "success"
            );


            $form[0].reset();


            $button.prop(
              "disabled",
              false
            );


            if (
              $button.is("input")
            ) {

              $button.val(
                originalText
              );

            } else {

              $button.text(
                originalText
              );

            }

          },
          900
        );

      }
    );

  };


  /* =========================================================
     FORM MESSAGE
     ========================================================= */

  var showFormMessage =
    function (
      $form,
      message,
      type
    ) {

      var $message =
        $form.find(
          ".form-message"
        );


      if (!$message.length) {

        $message = $(
          '<div class="form-message" ' +
          'role="alert"></div>'
        );


        $form.append(
          $message
        );

      }


      $message
        .removeClass(
          "success error"
        )
        .addClass(type)
        .text(message)
        .stop(true, true)
        .hide()
        .fadeIn(250);


      setTimeout(
        function () {

          $message.fadeOut(
            300
          );

        },
        5000
      );

    };


  /* =========================================================
     BACK TO TOP BUTTON
     ========================================================= */

  var initBackToTop = function () {

    var $button =
      $(".back-to-top");


    if (!$button.length) {
      return;
    }


    var updateButton =
      function () {

        if (
          $window.scrollTop() >
          500
        ) {

          $button.addClass(
            "show"
          );

        } else {

          $button.removeClass(
            "show"
          );

        }

      };


    updateButton();


    $window.on(
      "scroll",
      updateButton
    );


    $button.on(
      "click",
      function (e) {

        e.preventDefault();


        $("html, body").animate(
          {
            scrollTop: 0
          },
          700
        );

      }
    );

  };


  /* =========================================================
     FOOTER YEAR
     ========================================================= */

  var initFooterYear = function () {

    var $year = $(
      ".current-year, " +
      "#current-year"
    );


    if (!$year.length) {
      return;
    }


    $year.text(
      new Date().getFullYear()
    );

  };


  /* =========================================================
     AOS ANIMATION
     ========================================================= */

  var initAOS = function () {

    if (
      typeof AOS === "undefined"
    ) {
      return;
    }


    AOS.init({

      duration: 900,

      easing:
        "ease-out-cubic",

      once: true,

      offset: 80,

      disable: function () {

        return window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      }

    });

  };


  /* =========================================================
     ESCAPE KEY
     ========================================================= */

  var initEscapeKey = function () {

    $document.on(
      "keydown",
      function (e) {

        if (
          e.key === "Escape"
        ) {

          $(".search-popup")
            .removeClass(
              "is-visible"
            );

        }

      }
    );

  };


  /* =========================================================
     EXTERNAL LINKS
     ========================================================= */

  var initExternalLinks = function () {

    $('a[target="_blank"]')
      .each(
        function () {

          var rel =
            $(this).attr(
              "rel"
            ) || "";


          if (
            !rel.includes(
              "noopener"
            )
          ) {

            rel +=
              " noopener";

          }


          if (
            !rel.includes(
              "noreferrer"
            )
          ) {

            rel +=
              " noreferrer";

          }


          $(this).attr(
            "rel",
            $.trim(rel)
          );

        }
      );

  };


  /* =========================================================
     EMPTY LINKS
     ========================================================= */

  var initEmptyLinks = function () {

    $('a[href="#"]').on(
      "click",
      function (e) {

        e.preventDefault();

      }
    );

  };


  /* =========================================================
     HERO PARALLAX
     ========================================================= */

  var initHeroParallax = function () {

    var $hero =
      $(".hero");


    if (!$hero.length) {
      return;
    }


    /*
     * Respect reduced motion settings.
     */

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }


    $window.on(
      "scroll",
      function () {

        var scrollTop =
          $window.scrollTop();


        /*
         * Limit the effect to the
         * top part of the page.
         */

        if (
          scrollTop > 700
        ) {
          return;
        }


        $hero.find(
          ".hero-image, " +
          ".hero-background"
        ).css(
          "transform",
          "translateY(" +
          (
            scrollTop * 0.08
          ) +
          "px)"
        );

      }
    );

  };


  /* =========================================================
     IMAGE LAZY LOAD FALLBACK
     ========================================================= */

  var initLazyImages = function () {

    var $images =
      $("img[data-src]");


    if (!$images.length) {
      return;
    }


    if (
      "IntersectionObserver" in window
    ) {

      var observer =
        new IntersectionObserver(
          function (entries) {

            entries.forEach(
              function (entry) {

                if (
                  entry.isIntersecting
                ) {

                  var image =
                    entry.target;


                  image.src =
                    image.getAttribute(
                      "data-src"
                    );


                  image.removeAttribute(
                    "data-src"
                  );


                  observer.unobserve(
                    image
                  );

                }

              }
            );

          },
          {
            rootMargin:
              "200px"
          }
        );


      $images.each(
        function () {

          observer.observe(this);

        }
      );

    } else {

      $images.each(
        function () {

          this.src =
            this.getAttribute(
              "data-src"
            );


          this.removeAttribute(
            "data-src"
          );

        }
      );

    }

  };


  /* =========================================================
     CARD STAGGER ANIMATION
     ========================================================= */

  var initCardStagger = function () {

    $(
      ".programme-card, " +
      ".team-card, " +
      ".boichitro-team-card, " +
      ".impact-card"
    ).each(
      function (index) {

        if (
          !$(this).attr(
            "data-delay"
          )
        ) {

          $(this).attr(
            "data-delay",
            (
              (index % 4) *
              100
            )
          );

        }

      }
    );

  };


  /* =========================================================
     PAGE INITIALIZATION
     ========================================================= */

  $(document).ready(
    function () {

      /*
       * IMPORTANT:
       * Loader must be initialized first.
       */

      initLoader();


      /* Navigation */

      initNavbar();

      initMobileNavigation();

      initSmoothScroll();

      initActiveNavigation();


      /* Sliders */

      initHeroSlider();

      initCommunitySlider();

      initGenericSliders();


      /* Animations */

      initRevealAnimation();

      initCounters();

      initImageHover();

      initAOS();

      initCardStagger();


      /* Forms */

      initContactForm();


      /* Utilities */

      initBackToTop();

      initFooterYear();

      initEscapeKey();

      initExternalLinks();

      initEmptyLinks();


      /* Images */

      initLazyImages();


      /* Hero */

      initHeroParallax();

    }
  );


  /* =========================================================
     FINAL PAGE LOAD
     ========================================================= */

  $window.on(
    "load",
    function () {

      $("body").addClass(
        "fully-loaded"
      );


      $(".site-loader, .preloader")
        .addClass("loaded");

    }
  );


})(jQuery);