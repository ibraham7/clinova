// Google Tag Manager: lets marketing manage ad tags (Meta, Google Ads…) from the GTM console without code changes.
// The container ID (GTM-…) is public by nature: it appears in every page's source. VITE_GTM_ID in Netlify replaces it and
// "off" turns it off. Same rules as the other tags: never in /admin, the text editor, team browsers or for Global
// Privacy Control, and only after the visitor accepts cookies, so nothing reaches Google before that.
import { visitorTrackingAllowed } from "./allowed";
import { adConsentGiven } from "./consent";

declare global { interface Window { dataLayer?: unknown[] } }

const containerId = (typeof __GTM_ID__ !== "undefined" ? __GTM_ID__ : "").trim();
let active = false;

export function startGtm() {
    if (active || typeof window === "undefined" || !/^GTM-[A-Z0-9]{6,10}$/.test(containerId) || !visitorTrackingAllowed() || !adConsentGiven()) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
    document.head.appendChild(script);
}

/** Site conversion events for GTM triggers (clinova_lead, clinova_contact, clinova_view_content); no-op while GTM is off. */
export function gtmEvent(name: "Lead" | "Contact" | "ViewContent", params?: Record<string, string | number>) {
    if (!active) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: `clinova_${name.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase()}`, ...(params ?? {}) });
}
