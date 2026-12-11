"use client"

import { useEffect } from 'react';

const EDGE_MAP_X =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gx" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgb(240,0,0)" />
          <stop offset="14%" stop-color="rgb(128,0,0)" />
          <stop offset="86%" stop-color="rgb(128,0,0)" />
          <stop offset="100%" stop-color="rgb(16,0,0)" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#gx)" />
    </svg>`
  );

const EDGE_MAP_Y =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gy" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="rgb(0,240,0)" />
          <stop offset="14%" stop-color="rgb(0,128,0)" />
          <stop offset="86%" stop-color="rgb(0,128,0)" />
          <stop offset="100%" stop-color="rgb(0,16,0)" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#gy)" />
    </svg>`
  );

export default function LiquidGlassFilter() {
  useEffect(() => {
    const transparencyQuery = window.matchMedia?.('(prefers-reduced-transparency: reduce)');
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const updateCapability = () => {
      const reducedTransparency = transparencyQuery?.matches ?? false;
      const reducedMotion = motionQuery?.matches ?? false;
      const ua = navigator.userAgent;
      const isChromium =
        'chrome' in window &&
        /Chrome|Edg/.test(ua) &&
        !/Firefox|EdgIOS|CriOS|FxiOS|OPR/.test(ua);

      if (isChromium && !reducedTransparency && !reducedMotion) {
        document.documentElement.dataset.liquidRefract = 'true';
      } else {
        delete document.documentElement.dataset.liquidRefract;
      }
    };

    updateCapability();
    transparencyQuery?.addEventListener?.('change', updateCapability);
    motionQuery?.addEventListener?.('change', updateCapability);

    return () => {
      transparencyQuery?.removeEventListener?.('change', updateCapability);
      motionQuery?.removeEventListener?.('change', updateCapability);
    };
  }, []);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 opacity-0"
      width="0"
      height="0"
    >
      <defs>
        <filter
          id="liquid-glass-refract"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={EDGE_MAP_X}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="mapX"
          />
          <feImage
            href={EDGE_MAP_Y}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="mapY"
          />
          <feComposite
            in="mapX"
            in2="mapY"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="1"
            k4="0"
            result="dispMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="12"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
