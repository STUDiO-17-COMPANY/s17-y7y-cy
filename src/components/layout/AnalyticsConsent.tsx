"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { site } from "@/lib/site";

const container = process.env.NEXT_PUBLIC_GTM_ID || "";
const stream = process.env.NEXT_PUBLIC_GA4_ID || "";
const enabled = /^GTM-[A-Z0-9]+$/.test(container) && /^G-[A-Z0-9]+$/.test(stream);
const key = "phos-analytics-v1";
const messages = {
  en: ["Analytics cookies", "With your permission, Phós Optics uses Google Analytics to measure page visits and clicks on contact and booking links. You can change your choice in the footer.", "Decline", "Allow", "How Google uses data"],
  el: ["Cookies ανάλυσης", "Με τη συγκατάθεσή σας, η Phós Optics χρησιμοποιεί το Google Analytics για να μετρά τις επισκέψεις και τα κλικ σε συνδέσμους επικοινωνίας και κρατήσεων. Μπορείτε να αλλάξετε την επιλογή σας στο κάτω μέρος της σελίδας.", "Απόρριψη", "Αποδοχή", "Πώς χρησιμοποιεί η Google τα δεδομένα"],
  ru: ["Аналитические файлы cookie", "С вашего согласия Phós Optics использует Google Analytics для подсчёта посещений страниц и нажатий на ссылки для связи и записи. Изменить выбор можно внизу страницы.", "Отклонить", "Разрешить", "Как Google использует данные"],
};

function saved() {
  try {
    const [choice, end] = (localStorage.getItem(key) || "").split(":");
    if (Number(end) > Date.now() && (choice === "yes" || choice === "no")) return choice;
  } catch { /* Storage is optional. */ }
  return "";
}

function action(href: string) {
  if (href === site.phoneHref) return "call_click";
  if (href === "mailto:" + site.email) return "email_click";
  if (href === site.bookingUrl) return "booking_click";
  if (href === site.mapsUrl) return "directions_click";
  if (href === site.social.facebook || href === site.social.instagram) return "social_click";
  if (/^(?:\/(?:en|el|ru)?\/?)?#contact$/.test(href)) return "contact_navigation";
}

// Only send known page groups. No query strings, link destinations or appointment details.
function page(path: string) {
  const [, locale, section] = path.split("/");
  if (!["en", "el", "ru"].includes(locale)) return;
  const group = ["journal", "services", "brands", "contact"].includes(section) ? section : "home";
  return {
    page_location: site.url + "/" + locale + (group === "home" ? "" : "/" + group),
    page_title: "Phós Optics | " + group,
    page_referrer: "",
    site_language: locale,
    page_group: group,
  };
}

type TagWindow = Window & { dataLayer?: unknown[] };
function push(entry: unknown) {
  const w = window as TagWindow;
  (w.dataLayer ??= []).push(entry);
}
function tag(...args: unknown[]) {
  // Google reads gtag commands as an Arguments object.
  if (args.length) push(arguments);
}

const preferences = {
  ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  analytics_storage: "denied",
};
let active = false;
let lastPath = "";
function measure(path: string) {
  const fields = page(path);
  if (!fields || lastPath === path || location.origin !== site.url ||
      !enabled) return;
  lastPath = path;
  if (!active) {
    active = true;
    tag("consent", "default", preferences);
    tag("consent", "update", { ...preferences, analytics_storage: "granted" });
    tag("set", { ...fields, allow_google_signals: false, allow_ad_personalization_signals: false });
    // The GTM Google tag sends the first page view. History measurement is off in GA4.
    push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "origin";
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + container;
    document.head.appendChild(script);
  } else {
    tag("set", fields);
    tag("event", "page_view", { ...fields, send_to: stream });
  }
}
function stop() {
  if (!active) return;
  active = false;
  Reflect.set(window, "ga-disable-" + stream, true);
  tag("consent", "update", preferences);
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0].trim();
    if (!/^_ga(?:_|$)/.test(name)) continue;
    for (const domain of ["", "; Domain=phosoptics.com", "; Domain=www.phosoptics.com"])
      document.cookie = name + "=; Path=/; Max-Age=0" + domain;
  }
  location.reload();
}

export default function AnalyticsConsent() {
  const locale = useLocale();
  const path = usePathname();
  const [title, body, decline, accept, more] = messages[locale as keyof typeof messages] || messages.en;
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const settings = useRef<HTMLButtonElement>(null);
  const deny = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!enabled || location.origin !== site.url) return;
    setLive(true);
    const sync = () => {
      const v = saved();
      if (v !== "yes") stop();
      setOpen(!v);
      setAllowed(v === "yes");
    };
    sync();
    const update = (e: StorageEvent) => { if (e.key === key || e.key === null) sync(); };
    window.addEventListener("storage", update);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  useEffect(() => {
    if (!allowed) return;
    measure(path);
    const click = (e: MouseEvent) => {
      if (!active || !e.isTrusted || !(e.target instanceof Element)) return;
      const link = e.target.closest("a[href]");
      const name = action(link?.getAttribute("href") || "");
      if (name) tag("event", name, { ...page(path), send_to: stream });
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [path, allowed]);

  function choose(yes: boolean) {
    try { localStorage.setItem(key, (yes ? "yes:" : "no:") + (Date.now() + 180 * 86400000)); }
    catch { /* Apply the choice in memory only. */ }
    if (!yes) stop();
    setAllowed(yes);
    setOpen(false);
    if (settings.current && settings.current.getBoundingClientRect().top < window.innerHeight)
      settings.current?.focus({ preventScroll: true });
  }
  if (!live) return null;
  const button = "flex-1 rounded-full border border-black px-3 py-2 text-sm text-black hover:bg-black hover:text-white focus-visible:outline-2";
  return (
    <>
      <button ref={settings} type="button" className="text-sm underline" aria-expanded={open}
        onClick={() => {setOpen(true); requestAnimationFrame(() => deny.current?.focus());}}>
        {title}
      </button>
      {open && <aside aria-label={title} data-lenis-prevent
        className="fixed bottom-4 right-4 z-[99999] max-h-[85dvh] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-black/15 bg-white p-5 text-left font-sans text-black shadow-lg">
        <p className="text-base font-semibold">{title}</p>
        <p className="my-3 text-sm leading-relaxed">{body}{" "}
          <a className="underline" href="https://policies.google.com/technologies/partner-sites" rel="noreferrer" target="_blank">{more}</a>
        </p>
        <div className="flex flex-wrap gap-3">
          <button ref={deny} type="button" className={button} onClick={() => choose(false)}>{decline}</button>
          <button type="button" className={button} onClick={() => choose(true)}>{accept}</button>
        </div>
      </aside>}
    </>
  );
}

