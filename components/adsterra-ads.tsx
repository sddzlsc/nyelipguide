"use client";

import { useEffect, useRef, useState } from "react";

const NATIVE_CONTAINER_ID = "container-1f42f483672c8c25d3685d203cd4c1b3";
const NATIVE_SCRIPT_SRC = "https://bauval.org/21/1f42f483672c8c25d3685d203cd4c1b3";

const BANNER_KEY = "e966c1c52a8f4ac58211efa7a93b66a7";
const BANNER_SCRIPT_SRC = "https://bauval.org/22/e966c1c52a8f4ac58211efa7a93b66a7";

// Adsterra's iframe banner uses document.write. Running it in a same-origin
// srcdoc iframe keeps that write isolated from the Next.js document, including
// after client-side route changes.
type AdState = "pending" | "ready" | "failed";

const BANNER_SRCDOC = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${BANNER_KEY}',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${BANNER_SCRIPT_SRC}"></script>
  </body>
</html>`;

export function AdsterraAds() {
  const nativeHostRef = useRef<HTMLDivElement>(null);
  const [bannerState, setBannerState] = useState<AdState>("pending");
  const [nativeState, setNativeState] = useState<AdState>("pending");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setBannerState((current) =>
        current === "pending" ? "failed" : current,
      );
    }, 12000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const host = nativeHostRef.current;
    const container = host?.querySelector<HTMLElement>(
      `#${NATIVE_CONTAINER_ID}`,
    );
    if (!host || !container) return;

    const script = document.createElement("script");
    script.src = NATIVE_SCRIPT_SRC;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.setAttribute("fetchpriority", "high");
    script.dataset.adsterraNative = "true";

    let settled = false;
    const markReady = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      observer.disconnect();
      setNativeState("ready");
    };
    const observer = new MutationObserver(() => {
      if (container.childElementCount > 0 || container.textContent?.trim()) {
        markReady();
      }
    });
    observer.observe(container, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      observer.disconnect();
      setNativeState("failed");
    }, 12000);

    host.appendChild(script);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      script.remove();
    };
  }, []);

  const anyReady = bannerState === "ready" || nativeState === "ready";
  const allFailed = bannerState === "failed" && nativeState === "failed";
  if (allFailed) return null;

  return (
    <aside
      className={`adsterra-zone${anyReady ? "" : " is-pending"}`}
      aria-label="Iklan"
    >
      <p className="adsterra-label">Iklan</p>
      {bannerState !== "failed" && (
        <div className="adsterra-banner-slot">
          <iframe
            className="adsterra-banner-frame"
            title="Iklan dari Adsterra"
            srcDoc={BANNER_SRCDOC}
            width={300}
            height={250}
            onLoad={(event) => {
              const doc = event.currentTarget.contentDocument;
              const hasAd = Boolean(
                doc?.body?.querySelector("iframe, ins, img, a") ||
                  doc?.body?.innerText.trim(),
              );
              setBannerState(hasAd ? "ready" : "failed");
            }}
          />
        </div>
      )}
      <div
        ref={nativeHostRef}
        className="adsterra-native-slot"
        hidden={nativeState === "failed"}
      >
        <div id={NATIVE_CONTAINER_ID} />
      </div>
    </aside>
  );
}
