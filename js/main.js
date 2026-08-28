(function () {
  "use strict";

  /* ------------------------------------------------------------------
     모바일 내비게이션 토글
     ------------------------------------------------------------------ */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------
     사례 필터
     TODO [확인필요]: 실제 사례 데이터 확보 전까지 모든 카드는
     data-category="all" 이므로 어떤 필터를 선택해도 동일하게 노출됨.
     ------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var caseCards = document.querySelectorAll(".case-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");

      var filter = btn.getAttribute("data-filter");
      caseCards.forEach(function (card) {
        var category = card.getAttribute("data-category");
        var visible = filter === "all" || category === "all" || category === filter;
        card.style.display = visible ? "" : "none";
      });
    });
  });

  /* ------------------------------------------------------------------
     스크롤 리빌 — [data-reveal] 요소가 뷰포트에 들어오면 .is-visible 부여.
     [스타일 업데이트] U+유모바일 참고 지시로 인터랙티브 모션을 전면
     허용하면서 모든 주요 수치(스탯/실적/사례)에 카운트업을 확장 적용.
     data-reveal-delay 속성 값(0,1,2..)을 CSS 커스텀 프로퍼티로 옮겨
     같은 그룹 안에서 순차적으로 나타나게 한다.
     ------------------------------------------------------------------ */
  var revealTargets = document.querySelectorAll("[data-reveal]");
  revealTargets.forEach(function (el) {
    var delay = el.getAttribute("data-reveal-delay");
    if (delay !== null) el.style.setProperty("--reveal-delay", delay);
  });

  if (revealTargets.length) {
    if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      revealTargets.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ------------------------------------------------------------------
     헤더 스크롤 그림자 — 스크롤 시 헤더에 미세한 elevation 부여
     ------------------------------------------------------------------ */
  var siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    var toggleHeaderShadow = function () {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 4);
    };
    toggleHeaderShadow();
    window.addEventListener("scroll", toggleHeaderShadow, { passive: true });
  }

  /* ------------------------------------------------------------------
     Before/After 눈금 카드 · 주요 스탯 — 수치 카운트업
     data-count 속성이 있는 요소만 대상으로 하며, 값이 숫자로 해석되지
     않으면(예: [확인필요] 플레이스홀더) 애니메이션을 적용하지 않는다.
     ------------------------------------------------------------------ */
  var countTargets = document.querySelectorAll("[data-count]");

  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;

    var decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
    var duration = 1000;
    var start = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var current = target * progress;
      el.textContent = current.toFixed(decimals);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    }
    window.requestAnimationFrame(step);
  }

  if (countTargets.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      countTargets.forEach(function (el) { observer.observe(el); });
    } else {
      countTargets.forEach(animateCount);
    }
  }

  /* ------------------------------------------------------------------
     최종CTA 폼
     TODO [확인필요]: 실제 제출 연동(백엔드/이메일/CRM)이 필요함.
     현재는 프론트엔드 상태 변화만 처리.
     ------------------------------------------------------------------ */
  var contactForm = document.getElementById("contactForm");
  var contactSubmit = document.getElementById("cf-submit");

  if (contactForm && contactSubmit) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      contactSubmit.disabled = true;
      contactSubmit.textContent = "접수완료";
    });
  }
})();
