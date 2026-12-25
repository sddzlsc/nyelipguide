const ADSENSE_CLIENT = "ca-pub-3849638363928733";

/**
 * Official AdSense site code. It verifies the site for review and loads the
 * publisher tag once the account is approved.
 */
export function AdSenseScript() {
  return (
    <script
      id="adsense-publisher"
      async
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
    />
  );
}
