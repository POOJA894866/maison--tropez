"use client";
import { useEffect } from "react";

/**
 * ScrollReveal — mounts an IntersectionObserver that adds the
 * `visible` class to every element carrying a `data-reveal` attribute
 * once it enters the viewport. It also manages smooth client-side
 * anchor link scrolling for # hashes to ensure seamless SPAs navigation.
 */
export default function ScrollReveal() {
  useEffect(() => {
    // ── 1. ScrollReveal Intersection Observer ──
    const observedElements = new Set();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const scanAndObserve = () => {
      const targets = document.querySelectorAll("[data-reveal]");
      targets.forEach((el) => {
        if (!observedElements.has(el)) {
          observedElements.add(el);
          intersectionObserver.observe(el);
        }
      });
    };

    // Initial reveal scan
    scanAndObserve();

    // Set up MutationObserver to watch for dynamically added elements
    const mutationObserver = new MutationObserver(() => {
      scanAndObserve();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // ── 2. Global Smooth Anchor Scroll Observer ──
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Check if it's an anchor/hash link
      if (href.startsWith("#") || href.startsWith("/#")) {
        const id = href.replace("/#", "#");
        if (id === "#") return; // skip empty dummy links

        const targetElement = document.getElementById(id.substring(1));
        if (targetElement) {
          e.preventDefault();
          
          // Perform high-fidelity smooth scroll
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });

          // Smoothly update URL hash without jump
          window.history.pushState(null, "", id);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });

    // ── 3. Initial Load Scroll to Hash ──
    if (window.location.hash) {
      const targetId = window.location.hash.substring(1);
      setTimeout(() => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 600); // 600ms delay to ensure hydration is finished
    }

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
      document.removeEventListener("click", handleAnchorClick, { capture: true });
    };
  }, []);

  return null;
}
