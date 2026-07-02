// Debug utility untuk troubleshoot animasi
export function debugAnimation(label: string, data: any) {
  if (typeof window === "undefined") return;
  
  const isDev = import.meta.env.DEV;
  if (isDev) {
    console.log(`[Animation Debug] ${label}:`, data);
  }
}

export function logElementStatus(selector: string) {
  if (typeof window === "undefined") return;
  
  const element = document.querySelector(selector);
  const status = {
    selector,
    found: !!element,
    visible: element ? window.getComputedStyle(element).display !== "none" : false,
    html: element?.outerHTML?.substring(0, 100),
    rect: element?.getBoundingClientRect()
  };
  
  debugAnimation(`Element Status: ${selector}`, status);
  return element;
}

export function logSessionStorage() {
  if (typeof window === "undefined") return;
  
  debugAnimation("SessionStorage", {
    "portfolio-entrance-played": sessionStorage.getItem("portfolio-entrance-played")
  });
}

export function checkMotionPreference() {
  if (typeof window === "undefined") return false;
  
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  debugAnimation("Motion Preference", {
    prefersReduced,
    message: prefersReduced 
      ? "⚠️ prefers-reduced-motion is ENABLED - animations will be skipped"
      : "✓ prefers-reduced-motion is DISABLED - animations can run"
  });
  
  return prefersReduced;
}

