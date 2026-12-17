import React from "react";

interface VillageHealthCenterSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

export const VillageHealthCenterSvg: React.FC<VillageHealthCenterSvgProps> = ({
  className = "w-full h-auto",
  style,
}) => {
  return (
    <svg
      viewBox="0 0 900 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Soft gradient for ground horizon */}
        <linearGradient id="groundGrad" x1="0" y1="240" x2="0" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.08" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
        </linearGradient>

        {/* Tree foliage gradient */}
        <radialGradient id="foliageGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#15803d" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#166534" stopOpacity="0.9" />
        </radialGradient>
      </defs>

      {/* Gentle background terrain / distant village hillock */}
      <path
        d="M0 240 Q240 220, 480 232 T900 236 L900 360 L0 360 Z"
        fill="url(#groundGrad)"
      />

      {/* Winding village pathway */}
      <path
        d="M330 260 C320 280, 360 300, 340 330 C330 345, 300 355, 270 360 L450 360 C420 350, 400 335, 410 310 C425 285, 395 270, 380 260 Z"
        fill="currentColor"
        fillOpacity="0.07"
      />

      {/* --- VILLAGE HEALTH CENTRE BUILDING --- */}
      {/* Plinth / Foundation */}
      <rect x="230" y="248" width="310" height="14" rx="2" fill="currentColor" fillOpacity="0.25" />

      {/* Main walls */}
      <rect x="245" y="145" width="280" height="105" rx="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2.5" />

      {/* Sloped Tiled Roof (Rural clinic architectural style) */}
      <polygon
        points="225,145 260,85 510,85 545,145"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Roof ridge / tiles detail */}
      <line x1="260" y1="85" x2="510" y2="85" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="295" y1="95" x2="280" y2="140" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <line x1="345" y1="90" x2="335" y2="140" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <line x1="395" y1="90" x2="390" y2="140" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <line x1="445" y1="90" x2="445" y2="140" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <line x1="490" y1="95" x2="495" y2="140" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />

      {/* Clinic Front Banner / Signboard */}
      <rect x="300" y="112" width="170" height="26" rx="4" fill="white" stroke="currentColor" strokeWidth="2" />
      <text
        x="385"
        y="128"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill="#1e293b"
        letterSpacing="0.8"
      >
        HEALTH SUB-CENTRE
      </text>

      {/* Prominent Red-Cross & Heart Healthcare Symbol on Building */}
      <g transform="translate(365, 146)">
        {/* White circle backing */}
        <circle cx="20" cy="20" r="18" fill="white" stroke="#dc2626" strokeWidth="2.5" />
        {/* Red Cross */}
        <rect x="16" y="8" width="8" height="24" rx="1.5" fill="#dc2626" />
        <rect x="8" y="16" width="24" height="8" rx="1.5" fill="#dc2626" />
      </g>

      {/* Entrance Door & Porch with pillars */}
      <rect x="355" y="190" width="60" height="58" rx="4" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
      <path d="M355 210 Q385 198 415 210" stroke="currentColor" strokeWidth="2" fill="none" />
      {/* Door handles */}
      <circle cx="380" cy="226" r="2" fill="currentColor" />
      <circle cx="390" cy="226" r="2" fill="currentColor" />

      {/* Left Windows with cross panes */}
      <rect x="265" y="172" width="36" height="42" rx="3" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2" />
      <line x1="283" y1="172" x2="283" y2="214" stroke="currentColor" strokeWidth="1.5" />
      <line x1="265" y1="193" x2="301" y2="193" stroke="currentColor" strokeWidth="1.5" />

      {/* Right Windows with cross panes */}
      <rect x="468" y="172" width="36" height="42" rx="3" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2" />
      <line x1="486" y1="172" x2="486" y2="214" stroke="currentColor" strokeWidth="1.5" />
      <line x1="468" y1="193" x2="504" y2="193" stroke="currentColor" strokeWidth="1.5" />

      {/* Small steps leading up to porch */}
      <rect x="345" y="248" width="80" height="6" rx="1" fill="currentColor" fillOpacity="0.3" />
      <rect x="340" y="254" width="90" height="6" rx="1" fill="currentColor" fillOpacity="0.35" />

      {/* Solar Panel on side of clinic (modern rural health wellness centre) */}
      <polygon points="490,92 535,88 528,70 485,74" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
      <line x1="507" y1="72" x2="512" y2="90" stroke="currentColor" strokeWidth="1" />

      {/* --- LARGE SHADE TREE (Neem / Banyan) --- */}
      {/* Trunk and branches */}
      <path
        d="M145 254 C140 220, 125 180, 115 155 C125 150, 140 145, 145 130 C155 145, 170 150, 185 155 C175 180, 165 220, 165 254 Z"
        fill="currentColor"
        fillOpacity="0.35"
      />
      {/* Exposed roots */}
      <path d="M140 252 Q125 258 110 260" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M165 252 Q185 258 198 260" stroke="currentColor" strokeWidth="2" fill="none" />

      {/* Foliage clusters */}
      <circle cx="100" cy="130" r="45" fill="currentColor" fillOpacity="0.2" />
      <circle cx="150" cy="100" r="55" fill="currentColor" fillOpacity="0.25" />
      <circle cx="190" cy="135" r="42" fill="currentColor" fillOpacity="0.2" />
      <circle cx="120" cy="165" r="38" fill="currentColor" fillOpacity="0.2" />
      <circle cx="175" cy="165" r="35" fill="currentColor" fillOpacity="0.2" />

      {/* Small shrub on right side */}
      <circle cx="560" cy="245" r="18" fill="currentColor" fillOpacity="0.2" />
      <circle cx="580" cy="242" r="22" fill="currentColor" fillOpacity="0.22" />
      <circle cx="598" cy="247" r="16" fill="currentColor" fillOpacity="0.18" />

      {/* --- VILLAGE PEOPLE SILHOUETTES --- */}
      {/* 1. Health Worker / ASHA / Nurse walking towards clinic with medicine kit */}
      <g transform="translate(305, 218)">
        {/* Head */}
        <circle cx="12" cy="6" r="4.5" fill="currentColor" fillOpacity="0.65" />
        {/* Torso & Dupatta/Apron */}
        <path d="M7 12 L17 12 L20 28 L4 28 Z" fill="currentColor" fillOpacity="0.6" />
        {/* Skirt / Salwar */}
        <path d="M4 28 L20 28 L22 42 L2 42 Z" fill="currentColor" fillOpacity="0.65" />
        {/* Legs */}
        <line x1="8" y1="42" x2="7" y2="48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="42" x2="17" y2="48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        {/* Arm holding medical kit */}
        <line x1="6" y1="14" x2="0" y2="22" stroke="currentColor" strokeWidth="1.5" />
        <rect x="-4" y="22" width="7" height="6" rx="1" fill="#dc2626" />
      </g>

      {/* 2. Rural Villager walking with child along path */}
      <g transform="translate(425, 222)">
        {/* Villager Head with safa/turban outline */}
        <circle cx="10" cy="5" r="4.5" fill="currentColor" fillOpacity="0.6" />
        {/* Body (Kurta) */}
        <path d="M5 11 L15 11 L17 29 L3 29 Z" fill="currentColor" fillOpacity="0.55" />
        {/* Legs (Dhoti/Pajama) */}
        <line x1="7" y1="29" x2="6" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="13" y1="29" x2="15" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

        {/* Small child holding hand */}
        <circle cx="26" cy="18" r="3.2" fill="currentColor" fillOpacity="0.6" />
        <path d="M22 22 L30 22 L31 34 L21 34 Z" fill="currentColor" fillOpacity="0.5" />
        <line x1="24" y1="34" x2="23" y2="42" stroke="currentColor" strokeWidth="1.5" />
        <line x1="28" y1="34" x2="29" y2="42" stroke="currentColor" strokeWidth="1.5" />
        {/* Joined hands */}
        <line x1="15" y1="18" x2="23" y2="23" stroke="currentColor" strokeWidth="1.5" />
      </g>

      {/* 3. Elderly villager with walking stick resting under tree */}
      <g transform="translate(195, 214)">
        {/* Head */}
        <circle cx="10" cy="6" r="4" fill="currentColor" fillOpacity="0.55" />
        {/* Slouched body */}
        <path d="M6 12 Q14 11 15 26 L5 26 Z" fill="currentColor" fillOpacity="0.5" />
        <line x1="8" y1="26" x2="7" y2="42" stroke="currentColor" strokeWidth="2" />
        <line x1="13" y1="26" x2="14" y2="42" stroke="currentColor" strokeWidth="2" />
        {/* Walking stick */}
        <line x1="17" y1="15" x2="20" y2="44" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Soft flying birds in sky */}
      <path d="M380 50 Q386 44 392 50 Q398 44 404 50" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" fill="none" strokeLinecap="round" />
      <path d="M420 62 Q425 57 430 62 Q435 57 440 62" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.3" fill="none" strokeLinecap="round" />
    </svg>
  );
};
