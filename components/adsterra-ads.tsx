"use client";

import { useEffect, useRef } from "react";

const NATIVE_CONTAINER_ID = "container-1f42f483672c8c25d3685d203cd4c1b3";
const NATIVE_SCRIPT_SRC = "https://bauval.org/21/1f42f483672c8c25d3685d203cd4c1b3";

const BANNER_KEY = "e966c1c52a8f4ac58211efa7a93b66a7";
const BANNER_SCRIPT_SRC = "https://bauval.org/22/e966c1c52a8f4ac58211efa7a93b66a7";

// Adsterra's iframe banner uses document.write. Running it in a same-origin
// srcdoc iframe keeps that write isolated from the Next.js document, including
// after client-side route changes.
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

function AdsterraNative() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const script = document.createElement("script");
    script.src = NATIVE_SCRIPT_SRC;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.setAttribute("fetchpriority", "high");
    script.dataset.adsterraNative = "true";
    host.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div ref={hostRef} className="adsterra-native-slot">
      <div id={NATIVE_CONTAINER_ID} />
    </div>
  );
}

export function AdsterraAds() {
  return (
    <aside className="adsterra-zone" aria-label="Iklan">
      <p className="adsterra-label">Iklan</p>
      <div className="adsterra-banner-slot">
        <iframe
          className="adsterra-banner-frame"
          title="Iklan dari Adsterra"
          srcDoc={BANNER_SRCDOC}
          width={300}
          height={250}
        />
      </div>
      <AdsterraNative />
    </aside>
  );
}
