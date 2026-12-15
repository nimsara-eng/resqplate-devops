// Hand-drawn SVGs: logo, category art, hero art, QR pickup code
import React from 'react';

export function BrandMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#0B3B24" />
      <circle cx="20" cy="20.5" r="11.5" stroke="#34D399" strokeWidth="2.2" />
      <path
        d="M20 10.5C23.9 10.5 26.8 13.8 26.8 17.5C26.8 22.3 20 26.8 20 26.8C20 26.8 13.2 22.3 13.2 17.5C13.2 13.8 16.1 10.5 20 10.5Z"
        fill="#10B981"
      />
      <path
        d="M20 14.5V23.2M17.3 18.2L20 20.8L22.7 18.2"
        stroke="#ECFDF5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CategoryIllustration({ category }) {
  if (category === 'bakery') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M7 22C7 15.5 12 11 18 11C24 11 29 15.5 29 22C29 24.2 27.2 26 25 26H11C8.8 26 7 24.2 7 22Z"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="2"
        />
        <path
          d="M13 15.5C14 17 14 19.5 13.5 21M18 14.5V20.5M23 15.5C22 17 22 19.5 22.5 21"
          stroke="#B45309"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (category === 'buffet') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M8 23C8 17.5 12.5 13 18 13C23.5 13 28 17.5 28 23H8Z"
          fill="#DCFCE7"
          stroke="#15803D"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="10.5" r="2" fill="#16A34A" />
        <path d="M5.5 25.5H30.5" stroke="#0B3B24" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'produce') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M9 17H27L25 27H11L9 17Z"
          fill="#ECFDF5"
          stroke="#0F5132"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="14.5" cy="14" r="3.5" fill="#22C55E" />
        <circle cx="20.5" cy="13.5" r="4" fill="#F59E0B" />
      </svg>
    );
  }

  if (category === 'hoppers-kottu') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <ellipse cx="18" cy="21" rx="11" ry="6.5" fill="#ECFDF5" stroke="#0D9488" strokeWidth="2" />
        <ellipse cx="15" cy="19.5" rx="5.5" ry="3.2" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="1.4" />
        <circle cx="22.5" cy="20" r="3" fill="#FDE68A" stroke="#D97706" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M7.5 18.5H28.5C28.5 24 23.8 27.5 18 27.5C12.2 27.5 7.5 24 7.5 18.5Z"
        fill="#DCFCE7"
        stroke="#0B3B24"
        strokeWidth="2"
      />
      <path
        d="M10.5 18.5C11.5 14.5 14.5 12.5 18 12.5C21.5 12.5 24.5 14.5 25.5 18.5"
        fill="#FEF3C7"
        stroke="#D97706"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/**
 * Rich Illustrated Food Platter Banner shown on every Listing Card & Showcase
 * Clearly communicates WHAT kind of food is inside each listing with animated steam/aroma.
 */
export function FoodPlatterBanner({ category }) {
  if (category === 'bakery') {
    return (
      <svg viewBox="0 0 360 132" fill="none" className="platter-svg" aria-hidden="true">
        <rect width="360" height="132" fill="#FFFBEB" />
        <circle cx="305" cy="24" r="56" fill="#FDE68A" opacity="0.35" />
        <circle cx="48" cy="112" r="48" fill="#FED7AA" opacity="0.4" />
        {/* Wooden Bakery Tray */}
        <rect x="46" y="76" width="268" height="36" rx="14" fill="#F3E8D2" stroke="#D97706" strokeWidth="2" />
        {/* Seeded Multigrain Loaf */}
        <path
          d="M68 78C68 54 90 44 116 44C142 44 162 54 162 78H68Z"
          fill="#D97706"
          stroke="#92400E"
          strokeWidth="2"
        />
        <path d="M92 53L98 64M114 50L120 62M136 53L142 64" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
        {/* Sri Lankan Triangular Elawalu Roti & Fish Roll */}
        <polygon points="175,80 202,44 228,80" fill="#F59E0B" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="201" cy="67" r="3" fill="#78350F" />
        {/* Golden Crispy Roll & Croissant */}
        <rect x="234" y="58" width="58" height="22" rx="11" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
        <circle cx="248" cy="69" r="2" fill="#FFEDD5" />
        <circle cx="264" cy="69" r="2" fill="#FFEDD5" />
        <circle cx="278" cy="69" r="2" fill="#FFEDD5" />
        {/* Warm Aroma Waves */}
        <path className="steam-wisp wisp-1" d="M114 36C111 30 117 25 114 19" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <path className="steam-wisp wisp-2" d="M202 36C199 30 205 25 202 19" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
        <path className="steam-wisp wisp-3" d="M262 49C259 43 265 38 262 32" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'buffet') {
    return (
      <svg viewBox="0 0 360 132" fill="none" className="platter-svg" aria-hidden="true">
        <rect width="360" height="132" fill="#ECFDF5" />
        <circle cx="296" cy="24" r="54" fill="#A7F3D0" opacity="0.45" />
        <circle cx="62" cy="108" r="50" fill="#FEF3C7" opacity="0.55" />
        {/* Banquet Gastronorm Tray Base */}
        <rect x="44" y="84" width="272" height="26" rx="10" fill="#FFFFFF" stroke="#0B3B24" strokeWidth="2" />
        <line x1="34" y1="112" x2="326" y2="112" stroke="#0F5132" strokeWidth="2.5" strokeLinecap="round" />
        {/* Saffron Basmati Biriyani Mound */}
        <path
          d="M64 84C72 50 104 38 138 38C172 38 202 50 210 84H64Z"
          fill="#FDE68A"
          stroke="#D97706"
          strokeWidth="2"
        />
        {/* Fried Cashews, Mint Leaves & Saffron */}
        <circle cx="116" cy="56" r="3.2" fill="#16A34A" />
        <circle cx="144" cy="52" r="3.2" fill="#DC2626" />
        <circle cx="164" cy="64" r="3.2" fill="#16A34A" />
        <circle cx="128" cy="68" r="2.8" fill="#B45309" />
        {/* Rich Ceylon Chicken Curry Pot */}
        <path
          d="M222 66H298C298 81 284 90 260 90C236 90 222 81 222 66Z"
          fill="#0B3B24"
        />
        <ellipse cx="260" cy="66" rx="38" ry="9" fill="#EA580C" stroke="#0B3B24" strokeWidth="2" />
        <circle cx="250" cy="65" r="4" fill="#FDE047" />
        <circle cx="269" cy="66" r="3.5" fill="#22C55E" />
        {/* Animated Steam */}
        <path className="steam-wisp wisp-1" d="M126 30C123 23 129 18 126 11" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
        <path className="steam-wisp wisp-2" d="M154 28C151 21 157 16 154 9" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
        <path className="steam-wisp wisp-3" d="M260 50C257 43 263 38 260 31" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'produce') {
    return (
      <svg viewBox="0 0 360 132" fill="none" className="platter-svg" aria-hidden="true">
        <rect width="360" height="132" fill="#F0FDF4" />
        <circle cx="64" cy="28" r="48" fill="#BBF7D0" opacity="0.5" />
        <circle cx="304" cy="102" r="52" fill="#FEF08A" opacity="0.45" />
        {/* Leafy Gotukola & Kankung Behind Crate */}
        <circle cx="106" cy="56" r="24" fill="#16A34A" />
        <circle cx="132" cy="50" r="26" fill="#22C55E" />
        {/* Carrots & Ripe Bananas */}
        <path d="M168 78L192 36L206 42L186 80Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
        <path d="M196 36L202 26M202 38L210 30" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M216 68C228 44 256 40 276 54C260 60 242 68 232 80Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="2"
        />
        <circle cx="272" cy="70" r="14" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.8" />
        {/* Sanitized Supermarket Harvest Crate */}
        <rect x="68" y="72" width="224" height="42" rx="9" fill="#FFFFFF" stroke="#15803D" strokeWidth="2.2" />
        <line x1="82" y1="85" x2="278" y2="85" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
        <line x1="82" y1="98" x2="278" y2="98" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
        {/* Fresh Sparkles */}
        <circle className="steam-wisp wisp-1" cx="92" cy="28" r="3.5" fill="#16A34A" />
        <circle className="steam-wisp wisp-2" cx="252" cy="28" r="3.5" fill="#F59E0B" />
      </svg>
    );
  }

  if (category === 'hoppers-kottu') {
    return (
      <svg viewBox="0 0 360 132" fill="none" className="platter-svg" aria-hidden="true">
        <rect width="360" height="132" fill="#F0FDFA" />
        <circle cx="304" cy="28" r="52" fill="#CCFBF1" opacity="0.6" />
        <circle cx="52" cy="108" r="46" fill="#FEF3C7" opacity="0.55" />
        {/* Banana Leaf Platter */}
        <ellipse cx="180" cy="84" rx="132" ry="34" fill="#15803D" />
        <ellipse cx="180" cy="82" rx="122" ry="29" fill="#22C55E" />
        {/* Red String Hoppers Nests */}
        <ellipse cx="114" cy="78" rx="34" ry="18" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="3 2" />
        <ellipse cx="136" cy="84" rx="32" ry="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="3 2" />
        {/* Golden Coconut Kiri Hodi Bowl */}
        <circle cx="196" cy="74" r="22" fill="#0B3B24" />
        <circle cx="196" cy="73" r="18" fill="#FEF08A" />
        <path d="M190 72C195 68 202 70 205 75" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Sizzling Vegetable Kottu Mound & Lunu Miris */}
        <path
          d="M226 90C232 64 250 56 270 60C286 64 294 76 296 90H226Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="1.8"
        />
        <circle cx="242" cy="92" r="8" fill="#DC2626" />
        {/* Steam Wisps */}
        <path className="steam-wisp wisp-1" d="M124 50C121 43 127 38 124 31" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
        <path className="steam-wisp wisp-2" d="M196 46C193 39 199 34 196 27" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <path className="steam-wisp wisp-3" d="M262 48C259 41 265 36 262 29" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: Authentic Sri Lankan Rice & Curry Meal Box / Banana Leaf Spread
  return (
    <svg viewBox="0 0 360 132" fill="none" className="platter-svg" aria-hidden="true">
      <rect width="360" height="132" fill="#F0FDF4" />
      <circle cx="308" cy="24" r="52" fill="#DCFCE7" />
      <circle cx="54" cy="108" r="46" fill="#FEF3C7" opacity="0.65" />
      {/* Banana Leaf & Eco Plate */}
      <rect x="48" y="42" width="264" height="72" rx="22" fill="#166534" />
      <rect x="56" y="48" width="248" height="60" rx="17" fill="#22C55E" opacity="0.32" />
      {/* Steamed Red/White Rice Dome */}
      <circle cx="136" cy="78" r="28" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
      <circle cx="130" cy="72" r="2" fill="#F59E0B" />
      <circle cx="143" cy="77" r="2" fill="#EA580C" />
      {/* Polos / Jackfruit Curry Bowl */}
      <circle cx="200" cy="66" r="18" fill="#451A03" stroke="#FEF3C7" strokeWidth="1.8" />
      <circle cx="200" cy="66" r="13" fill="#9A3412" />
      {/* Tempered Yellow Dhal (Parippu) */}
      <circle cx="242" cy="72" r="17" fill="#0B3B24" stroke="#FEF3C7" strokeWidth="1.8" />
      <circle cx="242" cy="72" r="12.5" fill="#FACC15" />
      {/* Pol Sambol & Crispy Papadam */}
      <circle cx="202" cy="96" r="12" fill="#EA580C" stroke="#FFEDD5" strokeWidth="1.5" />
      <path d="M266 84C278 78 292 86 288 98C276 102 264 96 266 84Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
      {/* Rising Steam Wisps */}
      <path className="steam-wisp wisp-1" d="M136 38C133 31 139 26 136 19" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
      <path className="steam-wisp wisp-2" d="M200 38C197 31 203 26 200 19" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
      <path className="steam-wisp wisp-3" d="M242 44C239 37 245 32 242 25" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HeroRescueIllustration() {
  return (
    <svg
      viewBox="0 0 440 210"
      fill="none"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-label="Illustration of surplus food moving from Colombo kitchens to community receivers"
    >
      <rect width="440" height="210" rx="16" fill="#F2F8F4" />
      {/* Subtle Colombo Coastline & Grid */}
      <path
        d="M42 0V210M128 0V210M218 0V210M308 0V210M398 0V210M0 52H440M0 105H440M0 158H440"
        stroke="#DCE8E0"
        strokeWidth="1"
      />
      {/* Animated Connecting Rescue Route Curve */}
      <path
        className="anim-dash-flow"
        d="M92 112C150 56 268 158 346 96"
        stroke="#16A34A"
        strokeWidth="3.2"
        strokeDasharray="7 7"
        strokeLinecap="round"
      />

      {/* Node 1: Partner Kitchen */}
      <g transform="translate(28, 64)" className="anim-float-slow">
        <rect width="114" height="86" rx="14" fill="#FFFFFF" stroke="#C2D4C8" strokeWidth="1.5" />
        <rect x="14" y="14" width="34" height="34" rx="9" fill="#ECFDF5" />
        <path d="M23 33C23 28.5 26.5 25.5 31 25.5C35.5 25.5 39 28.5 39 33H23Z" fill="#16A34A" />
        <line x1="21" y1="35.5" x2="41" y2="35.5" stroke="#0B3B24" strokeWidth="2" strokeLinecap="round" />
        <path className="steam-wisp wisp-1" d="M28 22C27 19 30 17 28 14" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" />
        <path className="steam-wisp wisp-2" d="M34 22C33 19 36 17 34 14" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="56" y="18" width="44" height="7" rx="3.5" fill="#0B3B24" />
        <rect x="56" y="30" width="30" height="6" rx="3" fill="#86EFAC" />
        <text x="14" y="65" fill="#0B3B24" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          Fresh Surplus
        </text>
        <text x="14" y="77" fill="#52685C" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Rice, Bakery, Buffet
        </text>
      </g>

      {/* Center Live Dispatch Hub */}
      <g transform="translate(186, 66)" className="anim-float-delayed">
        <circle cx="34" cy="39" r="32" fill="#0B3B24" />
        <circle cx="34" cy="39" r="24" stroke="#34D399" strokeWidth="1.8" strokeDasharray="4 3" />
        <path
          d="M26 39.5L31.5 45L43 33.5"
          stroke="#ECFDF5"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="4" y="82" width="60" height="20" rx="10" fill="#DCFCE7" stroke="#86EFAC" />
        <text x="12" y="95.5" fill="#0B3B24" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          SAFE &amp; HOT
        </text>
      </g>

      {/* Node 3: Community NGO / Receiver */}
      <g transform="translate(298, 46)" className="anim-float-slow">
        <rect width="116" height="88" rx="14" fill="#FFFFFF" stroke="#C2D4C8" strokeWidth="1.5" />
        <rect x="14" y="14" width="32" height="32" rx="9" fill="#FEF3C7" />
        <path
          d="M30 21C32.8 21 35 23.2 35 26C35 29.8 30 33.5 30 33.5C30 33.5 25 29.8 25 26C25 23.2 27.2 21 30 21Z"
          fill="#D97706"
        />
        <rect x="54" y="18" width="46" height="7" rx="3.5" fill="#0B3B24" />
        <rect x="54" y="30" width="34" height="6" rx="3" fill="#FCD34D" />
        <text x="14" y="64" fill="#0B3B24" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          NGO &amp; Families
        </text>
        <text x="14" y="77" fill="#52685C" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Zero-cost pickup
        </text>
      </g>
    </svg>
  );
}

export function PickupQrCodeSvg({ code = 'RQP-4829' }) {
  const seed = code.split('').reduce((acc, ch, idx) => acc + ch.charCodeAt(0) * (idx + 3), 17);
  const cells = [];
  for (let r = 0; r < 9; r += 1) {
    for (let c = 0; c < 9; c += 1) {
      const isCorner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      if (isCorner) continue;
      if ((seed + r * 13 + c * 7) % 3 !== 0) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={12 + c * 8}
            y={12 + r * 8}
            width="6"
            height="6"
            rx="1.5"
            fill="#0B3B24"
          />
        );
      }
    }
  }

  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-label={`Verification QR for ${code}`}>
      <rect width="96" height="96" rx="12" fill="#FFFFFF" stroke="#C2D4C8" strokeWidth="1.5" />
      <rect x="12" y="12" width="20" height="20" rx="4" stroke="#0B3B24" strokeWidth="3" />
      <rect x="18" y="18" width="8" height="8" rx="1.5" fill="#16A34A" />
      <rect x="64" y="12" width="20" height="20" rx="4" stroke="#0B3B24" strokeWidth="3" />
      <rect x="70" y="18" width="8" height="8" rx="1.5" fill="#16A34A" />
      <rect x="12" y="64" width="20" height="20" rx="4" stroke="#0B3B24" strokeWidth="3" />
      <rect x="18" y="70" width="8" height="8" rx="1.5" fill="#16A34A" />
      {cells}
    </svg>
  );
}
