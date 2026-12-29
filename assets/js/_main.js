//  Theme change don't popup
 const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

/* ==========================================================================
   jQuery plugin settings and other scripts
   ========================================================================== */

   $(document).ready(function () {
    // FitVids init
    $("#main").fitVids();

    // Give wide content tables a horizontal scroll area on narrow screens.
    var responsiveTableWrappers = [];
    document.querySelectorAll("#main table").forEach(function (table) {
      if (table.closest(".table-scroll, .docs-table-scroll")) return;

      var wrapper = document.createElement("div");
      wrapper.className = "table-scroll";
      wrapper.setAttribute("role", "region");
      var caption = table.querySelector("caption");
      wrapper.setAttribute("aria-label", caption ? caption.textContent.trim() : "Scrollable data table");

      var headerRow = table.querySelector("thead tr") || table.querySelector("tr");
      if (headerRow && headerRow.children.length > 4) wrapper.classList.add("table-scroll--wide");

      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);

      responsiveTableWrappers.push(wrapper);
    });
    var updateTableScrollAccess = function () {
      responsiveTableWrappers.forEach(function (wrapper) {
        if (wrapper.scrollWidth > wrapper.clientWidth + 1) {
          wrapper.setAttribute("tabindex", "0");
        } else {
          wrapper.removeAttribute("tabindex");
        }
      });
    };
    window.requestAnimationFrame(updateTableScrollAccess);
    window.addEventListener("resize", updateTableScrollAccess, { passive: true });
  
    // Follow menu drop down
    $(".author__urls-wrapper button").on("click", function (e) {
      e.stopPropagation();
      var $button = $(this);
      var isVisible = $button.siblings(".author__urls").toggleClass("is--visible").hasClass("is--visible");
      $button.toggleClass("open", isVisible).attr("aria-expanded", isVisible);
    });

    // Close Follow dropdown when tapping/clicking outside (mobile fix)
    $(document).on("click touchstart", function (e) {
      if (!$(e.target).closest(".author__urls-wrapper").length) {
        $(".author__urls").removeClass("is--visible");
        $(".author__urls-wrapper button").removeClass("open").attr("aria-expanded", "false");
      }
    });

    // Prevent taps inside the dropdown from closing it
    $(".author__urls").on("click touchstart", function (e) {
      e.stopPropagation();
    });
  
    // Search toggle
    var searchToggle = $(".search__toggle");
    var searchContent = $(".search-content");
    var initialContent = $(".initial-content");

    var openSearch = function () {
      searchContent.addClass("is--visible");
      initialContent.addClass("is--hidden");
      searchToggle.attr("aria-expanded", "true");
      // set focus on input
      setTimeout(function () {
        if (searchContent.hasClass("is--visible")) {
          searchContent.find("input").focus();
        }
      }, 400);
    };

    var closeSearch = function () {
      searchContent.removeClass("is--visible");
      initialContent.removeClass("is--hidden");
      searchToggle.attr("aria-expanded", "false");
    };

    // Close search screen with Esc key
    $(document).keyup(function (e) {
      if (e.keyCode === 27 && searchContent.hasClass("is--visible")) {
        closeSearch();
      }
    });

    // Search toggle
    searchToggle.on("click", function () {
      if (searchContent.hasClass("is--visible")) {
        closeSearch();
      } else {
        openSearch();
      }
    });
  
    // Smooth scrolling
    var scroll = new SmoothScroll('a[href*="#"]', {
      // Keep in-page links clear of the sticky site header on every page.
      header: ".masthead",
      offset: 16,
      speed: 400,
      speedAsDuration: true,
      durationMax: 500,
    });

    // Resolve a TOC link's fragment to its heading element.
    var resolveHeadingForHash = function (link) {
      if (!link || !link.hash || link.hash.length < 2) return null;
      var fragment = link.hash.slice(1);
      try {
        return document.getElementById(decodeURIComponent(fragment));
      } catch (error) {
        return document.getElementById(fragment);
      }
    };

    // Resolve TOC fragments directly so every heading is positioned below the sticky masthead.
    document.querySelectorAll("nav.toc .toc__menu").forEach(function (tocMenu) {
      tocMenu.addEventListener("click", function (event) {
        var link = event.target.closest('a[href^="#"]');
        if (!link || !tocMenu.contains(link)) return;

        var heading = resolveHeadingForHash(link);
        if (!heading) return;

        event.preventDefault();
        if (window.location.hash !== link.hash) {
          window.history.pushState(null, "", link.hash);
        }

        if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });

        var masthead = document.querySelector(".masthead");
        var mastheadHeight = masthead ? masthead.getBoundingClientRect().height : 0;
        var top = window.pageYOffset + heading.getBoundingClientRect().top - mastheadHeight - 16;
        var behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        window.scrollTo({ top: Math.max(0, top), behavior: behavior });
      });
    });
  
    // Gumshoe scroll spy init
    if ($("nav.toc").length > 0) {
      var spy = new Gumshoe("nav.toc a", {
        // Active classes
        navClass: "active", // applied to the nav list item
        contentClass: "active", // applied to the content
  
        // Nested navigation
        nested: false, // if true, add classes to parents of active link
        nestedClass: "active", // applied to the parent items
  
        // Offset & reflow
        // Activate a section as its heading enters the upper third of the viewport.
        offset: function () { return Math.round(window.innerHeight * 0.35); },
        reflow: true, // if true, listen for reflows
  
        // Event support
        events: true, // if true, emit custom events
      });
    }
  
    // Keep the active item visible inside every scrollable sticky table of contents.
    document.querySelectorAll("aside.sidebar__right.sticky nav.toc").forEach(function (tocNav) {
      var tocMenu = tocNav.querySelector(".toc__menu");
      if (!tocMenu) return;

      var tocSections = Array.prototype.map.call(tocNav.querySelectorAll('.toc__menu a[href^="#"]'), function (link) {
        return { link: link, heading: resolveHeadingForHash(link) };
      }).filter(function (section) { return section.heading; });

      var scrollActiveTocItem = function () {
        if (tocMenu.scrollHeight <= tocMenu.clientHeight) return;

        var activeItem = null;
        var activationLine = Math.round(window.innerHeight * 0.35);
        tocSections.forEach(function (section) {
          if (section.heading.getBoundingClientRect().top <= activationLine) {
            activeItem = section.link.closest("li");
          }
        });
        if (!activeItem) return;

        var menuBounds = tocMenu.getBoundingClientRect();
        var itemBounds = activeItem.getBoundingClientRect();
        var padding = 8;
        var movement = 0;

        if (itemBounds.top < menuBounds.top + padding) {
          movement = itemBounds.top - menuBounds.top - padding;
        } else if (itemBounds.bottom > menuBounds.bottom - padding) {
          movement = itemBounds.bottom - menuBounds.bottom + padding;
        }

        if (movement) tocMenu.scrollTop += movement;
      };

      var tocObserver = new MutationObserver(scrollActiveTocItem);
      tocObserver.observe(tocMenu, { attributes: true, attributeFilter: ["class"], subtree: true });
      window.addEventListener("resize", scrollActiveTocItem, { passive: true });
      var tocScrollFrame = false;
      window.addEventListener("scroll", function () {
        if (tocScrollFrame) return;
        tocScrollFrame = true;
        window.requestAnimationFrame(function () {
          tocScrollFrame = false;
          scrollActiveTocItem();
        });
      }, { passive: true });
      scrollActiveTocItem();
    });
  
    // add lightbox class to all image links
    $(
      "a[href$='.jpg'],a[href$='.jpeg'],a[href$='.JPG'],a[href$='.png'],a[href$='.gif'],a[href$='.webp']"
    ).has("> img").addClass("image-popup");
  
    // Magnific-Popup options
    $(".image-popup").magnificPopup({
      // disableOn: function() {
      //   if( $(window).width() < 500 ) {
      //     return false;
      //   }
      //   return true;
      // },
      type: "image",
      tLoading: "Loading image #%curr%...",
      gallery: {
        enabled: true,
        navigateByImgClick: true,
        preload: [0, 1], // Will preload 0 - before current, and 1 after the current image
      },
      image: {
        tError: '<a href="%url%">Image #%curr%</a> could not be loaded.',
      },
      // Magnific Popup 1.2.0 defaults status-indicator text to .text() (XSS
      // hardening) instead of always using .html(). Our tError string above
      // is a hardcoded developer string (not user/CMS input), so it's safe
      // to opt back into HTML rendering here to keep the "Image #N" link.
      allowHTMLInStatusIndicator: true,
      removalDelay: 500, // Delay in milliseconds before popup is removed
      // Class that is added to body when popup is open.
      // make it unique to apply your CSS animations just to this exact popup
      mainClass: "mfp-zoom-in",
      callbacks: {
        beforeOpen: function () {
          // just a hack that adds mfp-anim class to markup
          this.st.image.markup = this.st.image.markup.replace(
            "mfp-figure",
            "mfp-figure mfp-with-anim"
          );
        },
      },
      closeOnContentClick: true,
      midClick: true, // allow opening popup on middle mouse click. Always set it to true if you don't provide alternative source.
    });
  
    // Add anchors for headings
    (function () {
      var pageContentElement = document.querySelector(".page__content");
      if (!pageContentElement) return;
  
      pageContentElement
        .querySelectorAll("h1, h2, h3, h4, h5, h6")
        .forEach(function (element) {
          var id = element.getAttribute("id");
          if (id) {
            var anchor = document.createElement("a");
            anchor.className = "header-link";
            anchor.href = "#" + id;
            anchor.innerHTML =
              '<i class="fas fa-link"></i>';
            anchor.title = "Permalink";
            element.appendChild(anchor);
          }
        });
    })();
  
    // Add copy button for <pre> blocks
    var copyText = function (text) {
      if (navigator.clipboard) {
        return navigator.clipboard.writeText(text).then(
          () => true,
          () => {
            console.error("Failed to copy text to clipboard");
            return false;
          }
        );
      } else {
        var isRTL = document.documentElement.getAttribute("dir") === "rtl";
  
        var textarea = document.createElement("textarea");
        textarea.className = "clipboard-helper";
        textarea.style[isRTL ? "right" : "left"] = "-9999px";
        // Move element to the same position vertically
        var yPosition = window.scrollY || document.documentElement.scrollTop;
        textarea.style.top = yPosition + "px";
  
        textarea.setAttribute("readonly", "");
        textarea.value = text;
        document.body.appendChild(textarea);
  
        var success = true;
        try {
          textarea.select();
          success = document.execCommand("copy");
        } catch (e) {
          success = false;
        }
        textarea.parentNode.removeChild(textarea);
        return Promise.resolve(success);
      }
    };
  
    var copyButtonEventListener = function (event) {
      var thisButton = event.target;
  
      // Locate the <code> element
      var codeBlock = thisButton.nextElementSibling;
      while (codeBlock && codeBlock.tagName.toLowerCase() !== "code") {
        codeBlock = codeBlock.nextElementSibling;
      }
      if (!codeBlock) {
        // No <code> found - wtf?
        console.warn(thisButton);
        throw new Error("No code block found for this button.");
      }
  
      // Skip line numbers if present (i.e. {% highlight lineno %})
      var realCodeBlock = codeBlock.querySelector("td.code, td.rouge-code");
      if (realCodeBlock) {
        codeBlock = realCodeBlock;
      }
      return copyText(codeBlock.innerText).then(function (result) {
        // Restore the focus to the button
        thisButton.focus();
        if (result) {
          if (thisButton.copiedTimer !== null && thisButton.copiedTimer !== undefined) {
            clearTimeout(thisButton.copiedTimer);
          }
          thisButton.classList.add('copied');
          thisButton.copiedTimer = setTimeout(function () {
            thisButton.classList.remove('copied');
            clearTimeout(thisButton.copiedTimer);
            thisButton.copiedTimer = null;
          }, 1500);
        }
        return result;
      });
    };
  
    if (window.enable_copy_code_button) {
      document
        .querySelectorAll(".page__content pre.highlight > code")
        .forEach(function (element, index, parentList) {
          // Locate the <pre> element
          var container = element.parentElement;
          // Sanity check - don't add an extra button if there's already one
          if (container.firstElementChild.tagName.toLowerCase() !== "code") {
            return;
          }
          var copyButton = document.createElement("button");
          copyButton.title = "Copy to clipboard";
          copyButton.className = "clipboard-copy-button";
          copyButton.innerHTML = '<i class="far fa-fw fa-copy"></i><i class="fas fa-fw fa-check copied"></i>';
          copyButton.addEventListener("click", copyButtonEventListener);
          container.prepend(copyButton);
        });
    }
  });

  // Dark theme setting
  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    if (!toggleBtn || !icon) return;

    const toggleControl = toggleBtn.querySelector('button') || toggleBtn;

    const updateThemeIcon = function (theme) {
      const isDark = theme === 'dark';
      icon.classList.remove('fa-sun', 'fa-moon');
      icon.classList.add(isDark ? 'fa-sun' : 'fa-moon');
      toggleControl.setAttribute('aria-pressed', String(isDark));
      toggleControl.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    };
    updateThemeIcon(document.documentElement.getAttribute('data-theme'));

    toggleControl.addEventListener('click', (event) => {
      event.preventDefault();

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);

      if (event.detail > 0) {
        toggleControl.blur();
        window.requestAnimationFrame(() => toggleControl.blur());
      }
    });
  });
