import { site } from "@/config/site";

/**
 * Adds Google Tag Manager to the document head on every route.
 */
export function TagManager() {
  const id = site.tracking.gtmId;
  if (!/^GTM-[A-Z0-9]+$/.test(id)) return null;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});`,
        }}
      />
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`} />
    </>
  );
}
