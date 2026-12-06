// Ilustrasi 2D vektor bergaya clean & playful untuk FaktaQuest

export function Mascot({ mood = "detective", size = 120, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft sky shadow */}
      <ellipse cx="70" cy="128" rx="38" ry="7" fill="#DBEAFE" />

      {/* Sparkles for celebrate / detective */}
      {mood === "celebrate" && (
        <>
          <path d="M22 30L25 37L32 40L25 43L22 50L19 43L12 40L19 37Z" fill="#FFC800" />
          <path d="M118 24L120 29L125 31L120 33L118 38L116 33L111 31L116 29Z" fill="#1CB0F6" />
          <circle cx="32" cy="18" r="4" fill="#58CC02" />
          <circle cx="110" cy="48" r="3.5" fill="#FFC800" />
        </>
      )}

      {/* Anger mark for angry mood */}
      {mood === "angry" && (
        <g stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round">
          <path d="M104 20C108 24 108 26 104 30" />
          <path d="M116 20C112 24 112 26 116 30" />
          <path d="M105 32C109 28 111 28 115 32" />
          <path d="M105 18C109 22 111 22 115 18" />
        </g>
      )}

      {/* Left Wing */}
      {mood === "celebrate" ? (
        <path
          d="M36 74C22 58 18 42 26 36C33 31 44 46 47 64Z"
          fill="#1D4ED8"
        />
      ) : mood === "happy" ? (
        <path
          d="M38 78C24 64 20 50 28 45C35 41 44 54 46 69Z"
          fill="#1D4ED8"
        />
      ) : (
        <path
          d="M36 68C25 74 23 94 34 102C42 108 46 92 45 75Z"
          fill="#1D4ED8"
        />
      )}

      {/* Right Wing */}
      {mood === "celebrate" ? (
        <path
          d="M104 74C118 58 122 42 114 36C107 31 96 46 93 64Z"
          fill="#1D4ED8"
        />
      ) : mood === "thinking" ? (
        <path
          d="M98 76C108 72 110 88 94 92C85 94 82 84 90 79Z"
          fill="#1D4ED8"
        />
      ) : (
        <path
          d="M104 68C115 74 117 94 106 102C98 108 94 92 95 75Z"
          fill="#1D4ED8"
        />
      )}

      {/* Body */}
      <rect x="34" y="34" width="72" height="84" rx="36" fill="#2563EB" />
      {/* Ear tufts */}
      <path d="M40 42L32 25L53 35Z" fill="#2563EB" />
      <path d="M100 42L108 25L87 35Z" fill="#2563EB" />
      <path d="M41 39L36 29L48 35Z" fill="#1CB0F6" />
      <path d="M99 39L104 29L92 35Z" fill="#1CB0F6" />

      {/* Sky-blue face mask */}
      <circle cx="54" cy="60" r="20" fill="#1CB0F6" />
      <circle cx="86" cy="60" r="20" fill="#1CB0F6" />

      {/* Belly */}
      <ellipse cx="70" cy="96" rx="24" ry="20" fill="#DBEAFE" />
      <path
        d="M58 93C62 97 66 97 70 93C74 97 78 97 82 93"
        stroke="#93C5FD"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M62 103C66 106 74 106 78 103"
        stroke="#93C5FD"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <circle cx="54" cy="60" r="14" fill="#FFFFFF" />
      <circle cx="86" cy="60" r="14" fill="#FFFFFF" />

      {mood === "angry" ? (
        <>
          <circle cx="55" cy="61" r="6" fill="#1E293B" />
          <circle cx="85" cy="61" r="6" fill="#1E293B" />
          <circle cx="56.5" cy="59" r="2" fill="#FFFFFF" />
          <circle cx="86.5" cy="59" r="2" fill="#FFFFFF" />
          {/* Slanted angry brows */}
          <path d="M40 48L65 56" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M100 48L75 56" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
        </>
      ) : mood === "oops" ? (
        <>
          <circle cx="54" cy="60" r="4.5" fill="#1E293B" />
          <circle cx="86" cy="60" r="4.5" fill="#1E293B" />
          {/* Sweatdrop */}
          <path d="M109 42C109 42 116 50 116 54C116 57.5 113 60 109 60C105 60 102 57.5 102 54C102 50 109 42 109 42Z" fill="#38BDF8" />
        </>
      ) : mood === "happy" || mood === "celebrate" ? (
        <>
          <circle cx="55" cy="59" r="7" fill="#1E293B" />
          <circle cx="85" cy="59" r="7" fill="#1E293B" />
          <circle cx="57" cy="56" r="2.6" fill="#FFFFFF" />
          <circle cx="87" cy="56" r="2.6" fill="#FFFFFF" />
          {/* Rosy cheeks */}
          <ellipse cx="42" cy="70" rx="5" ry="3" fill="#93C5FD" opacity="0.7" />
          <ellipse cx="98" cy="70" rx="5" ry="3" fill="#93C5FD" opacity="0.7" />
        </>
      ) : (
        <>
          <circle cx="56" cy="60" r="7" fill="#1E293B" />
          <circle cx="88" cy="60" r="7" fill="#1E293B" />
          <circle cx="58" cy="57" r="2.5" fill="#FFFFFF" />
          <circle cx="90" cy="57" r="2.5" fill="#FFFFFF" />
        </>
      )}

      {/* Beak */}
      <path d="M64 67L76 67L70 76Z" fill="#FFC800" stroke="#D99B00" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Detective Cap */}
      {mood === "detective" && (
        <g>
          <path d="M44 35C48 20 92 20 96 35Z" fill="#1E40AF" />
          <rect x="38" y="33" width="64" height="7" rx="3.5" fill="#1D4ED8" />
          <rect x="46" y="31" width="48" height="3.5" rx="1.75" fill="#FFC800" />
        </g>
      )}

      {/* Magnifying Glass for Detective */}
      {mood === "detective" && (
        <g transform="translate(82, 74) rotate(-20)">
          <rect x="15" y="29" width="7" height="19" rx="3.5" fill="#1E293B" />
          <circle cx="18.5" cy="17" r="14" fill="#E0F2FE" stroke="#1E40AF" strokeWidth="4.5" />
          <path d="M12 12C14 9 18 8 22 9" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {/* Thinking bubble clue */}
      {mood === "thinking" && (
        <g>
          <circle cx="114" cy="36" r="12" fill="#EFF6FF" stroke="#1CB0F6" strokeWidth="2.5" />
          <text x="114" y="41" textAnchor="middle" fill="#2563EB" fontSize="14" fontWeight="900" fontFamily="Nunito, sans-serif">?</text>
          <circle cx="101" cy="48" r="3" fill="#1CB0F6" />
        </g>
      )}

      {/* Feet */}
      <rect x="48" y="116" width="14" height="8" rx="4" fill="#FFC800" />
      <rect x="78" y="116" width="14" height="8" rx="4" fill="#FFC800" />
    </svg>
  );
}

export function AvatarSvg({ id = "a1", size = 44 }) {
  const configs = {
    a1: { bg: "#DBEAFE", ring: "#2563EB" },
    a2: { bg: "#E0F2FE", ring: "#1CB0F6" },
    a3: { bg: "#FEF3C7", ring: "#F59E0B" },
    a4: { bg: "#EDE9FE", ring: "#6366F1" },
    a5: { bg: "#DCFCE7", ring: "#16A34A" },
  };
  const c = configs[id] || configs.a1;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill={c.bg} stroke={c.ring} strokeWidth="3" />
      {id === "a1" && (
        <g>
          {/* Detective character */}
          <path d="M16 54C18 42 46 42 48 54" fill="#2563EB" />
          <circle cx="32" cy="31" r="12" fill="#FDE68A" />
          <path d="M18 25C20 15 44 15 46 25Z" fill="#1E40AF" />
          <rect x="14" y="24" width="36" height="4.5" rx="2.25" fill="#1D4ED8" />
          <circle cx="27.5" cy="32" r="2" fill="#1E293B" />
          <circle cx="36.5" cy="32" r="2" fill="#1E293B" />
          <path d="M29 37C31 39 33 39 35 37" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {id === "a2" && (
        <g>
          {/* Owl */}
          <rect x="17" y="18" width="30" height="34" rx="15" fill="#2563EB" />
          <path d="M19 22L15 13L25 18Z" fill="#2563EB" />
          <path d="M45 22L49 13L39 18Z" fill="#2563EB" />
          <circle cx="25.5" cy="30" r="6.5" fill="#FFFFFF" />
          <circle cx="38.5" cy="30" r="6.5" fill="#FFFFFF" />
          <circle cx="26" cy="30" r="3" fill="#1E293B" />
          <circle cx="38" cy="30" r="3" fill="#1E293B" />
          <path d="M29.5 34.5L34.5 34.5L32 39Z" fill="#FFC800" />
          <ellipse cx="32" cy="46" rx="10" ry="6" fill="#DBEAFE" />
        </g>
      )}
      {id === "a3" && (
        <g>
          {/* Fox */}
          <path d="M16 26L20 13L29 22Z" fill="#EA580C" />
          <path d="M48 26L44 13L35 22Z" fill="#EA580C" />
          <ellipse cx="32" cy="35" rx="16" ry="14" fill="#F97316" />
          <path d="M18 37C22 33 27 38 32 45C37 38 42 33 46 37C44 45 38 49 32 49C26 49 20 45 18 37Z" fill="#FFF7ED" />
          <circle cx="26" cy="32" r="2.4" fill="#1E293B" />
          <circle cx="38" cy="32" r="2.4" fill="#1E293B" />
          <circle cx="32" cy="39" r="2.6" fill="#1E293B" />
        </g>
      )}
      {id === "a4" && (
        <g>
          {/* Robot */}
          <line x1="32" y1="12" x2="32" y2="19" stroke="#4F46E5" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="11" r="3" fill="#1CB0F6" />
          <rect x="16" y="19" width="32" height="27" rx="8" fill="#6366F1" />
          <rect x="20" y="25" width="24" height="12" rx="4" fill="#0F172A" />
          <circle cx="26.5" cy="31" r="2.8" fill="#38BDF8" />
          <circle cx="37.5" cy="31" r="2.8" fill="#38BDF8" />
          <rect x="24" y="40" width="16" height="3" rx="1.5" fill="#C7D2FE" />
          <path d="M20 48H44V56H20Z" fill="#4F46E5" />
        </g>
      )}
      {id === "a5" && (
        <g>
          {/* Data Wizard */}
          <path d="M18 54C20 44 44 44 46 54" fill="#15803D" />
          <circle cx="32" cy="34" r="10.5" fill="#FDE68A" />
          <path d="M18 27L32 10L46 27Z" fill="#2563EB" />
          <ellipse cx="32" cy="27" rx="17" ry="4" fill="#1D4ED8" />
          <circle cx="28" cy="34" r="2" fill="#1E293B" />
          <circle cx="36" cy="34" r="2" fill="#1E293B" />
          <path d="M27 40C29 44 35 44 37 40" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
}

export function NavIcon({ name, active = false }) {
  const primary = active ? "#2563EB" : "#94A3B8";
  const soft = active ? "#93C5FD" : "#E2E8F0";

  if (name === "home") {
    return (
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M4.5 13.2L12.7 6.1C13.45 5.45 14.55 5.45 15.3 6.1L23.5 13.2C24.1 13.7 23.75 14.7 22.95 14.7H21.5V22C21.5 23.1 20.6 24 19.5 24H8.5C7.4 24 6.5 23.1 6.5 22V14.7H5.05C4.25 14.7 3.9 13.7 4.5 13.2Z"
          fill={primary}
        />
        <rect x="11.2" y="15.5" width="5.6" height="8.5" rx="2.5" fill={soft} />
      </svg>
    );
  }
  if (name === "arena") {
    return (
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M8.5 5.5H19.5V12.5C19.5 15.7 17.1 18.2 14 18.2C10.9 18.2 8.5 15.7 8.5 12.5V5.5Z"
          fill={primary}
        />
        <path d="M8.5 7.5H5.5C5.5 11.2 6.8 13 8.5 13.2" stroke={primary} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M19.5 7.5H22.5C22.5 11.2 21.2 13 19.5 13.2" stroke={primary} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="12.2" y="18" width="3.6" height="3.5" fill={soft} />
        <rect x="9.2" y="21.2" width="9.6" height="3.2" rx="1.6" fill={primary} />
      </svg>
    );
  }
  if (name === "shop") {
    return (
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M6 12H22V21.5C22 22.9 20.9 24 19.5 24H8.5C7.1 24 6 22.9 6 21.5V12Z" fill={soft} />
        <path d="M4.5 9.2L6.2 5H21.8L23.5 9.2C23.8 10.6 22.7 12 21.2 12H6.8C5.3 12 4.2 10.6 4.5 9.2Z" fill={primary} />
        <rect x="11" y="15.5" width="6" height="5" rx="2" fill={primary} />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="10.5" fill={soft} />
      <circle cx="14" cy="11" r="4" fill={primary} />
      <path d="M7.5 21.2C8.8 17.8 11.2 16.5 14 16.5C16.8 16.5 19.2 17.8 20.5 21.2" fill={primary} />
    </svg>
  );
}

export function StatusIcon({ name, size = 22, color }) {
  const s = size;
  switch (name) {
    case "flame":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12.7 2.2C12.7 2.2 18.5 6.8 18.5 12.8C18.5 16.9 15.6 20.2 12 20.2C8.4 20.2 5.5 17 5.5 13C5.5 9.8 7.5 7.4 8.7 6.3C8.7 8.4 10 9.4 10.7 9.4C10.3 6.6 12.7 2.2 12.7 2.2Z" fill="#FF9600" />
          <path d="M12 11.4C12 11.4 14.8 13.4 14.8 16C14.8 17.7 13.5 19 12 19C10.5 19 9.2 17.7 9.2 16C9.2 14.2 10.8 12.6 12 11.4Z" fill="#FFC800" />
        </svg>
      );
    case "star":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.4L14.8 8.3L21.3 9.2L16.5 13.7L17.7 20.2L12 17.1L6.3 20.2L7.5 13.7L2.7 9.2L9.2 8.3L12 2.4Z" fill={color || "#2563EB"} stroke={color || "#1D4ED8"} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case "coin":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FFC800" stroke="#D99B00" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="6" fill="#FFE066" />
          <path d="M12 8.2V15.8M9.8 10.4H13.4C14.2 10.4 14.8 11 14.8 11.7C14.8 12.4 14.2 13 13.4 13H9.8" stroke="#B45309" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "shield":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L19.5 5.6V11.8C19.5 16.5 16.2 20.2 12 21.6C7.8 20.2 4.5 16.5 4.5 11.8V5.6L12 2.5Z" fill={color || "#1CB0F6"} />
          <path d="M9.2 12.2L11.2 14.2L15.2 10.1" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "check":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5.5 12.5L10 17L18.8 7.5" stroke={color || "#FFFFFF"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "lock":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 10V7.8C8 5.6 9.8 3.8 12 3.8C14.2 3.8 16 5.6 16 7.8V10" stroke={color || "#94A3B8"} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="5.5" y="10" width="13" height="10" rx="3" fill={color || "#94A3B8"} />
          <circle cx="12" cy="15" r="1.4" fill="#FFFFFF" />
        </svg>
      );
    case "bolt":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.5 2.5L5.5 13.5H12L10.5 21.5L18.5 10.5H12L13.5 2.5Z" fill={color || "#FFFFFF"} stroke={color || "#FFFFFF"} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case "swords":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19L10.5 13.5M19 5L11.5 12.5M6.5 15.5L8.5 17.5" stroke={color || "#FFFFFF"} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M19 19L13.5 13.5M5 5L12.5 12.5M17.5 15.5L15.5 17.5" stroke={color || "#FFFFFF"} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "gift":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" rx="2.5" fill="#1CB0F6" />
          <rect x="3" y="7" width="18" height="4" rx="1.8" fill="#2563EB" />
          <rect x="10.7" y="7" width="2.6" height="13" fill="#FFC800" />
          <path d="M12 7C9.5 7 7.8 5.5 8.5 4.2C9.2 3 11.4 4.2 12 7ZM12 7C14.5 7 16.2 5.5 15.5 4.2C14.8 3 12.6 4.2 12 7Z" stroke="#FFC800" strokeWidth="2" />
        </svg>
      );
    case "siren":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 16V11C7 8.2 9.2 6 12 6C14.8 6 17 8.2 17 11V16H7Z" fill={color || "#FF4B4B"} />
          <rect x="5" y="16" width="14" height="3.5" rx="1.75" fill="#1E293B" />
          <path d="M12 2.2V3.8M5 5L6.2 6.2M19 5L17.8 6.2" stroke={color || "#FF4B4B"} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "trophy":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 4H17V10.5C17 13.3 14.8 15.5 12 15.5C9.2 15.5 7 13.3 7 10.5V4Z" fill="#FFC800" />
          <path d="M7 6H4.5C4.5 9.2 5.7 10.8 7 11M17 6H19.5C19.5 9.2 18.3 10.8 17 11" stroke="#D99B00" strokeWidth="2" strokeLinecap="round" />
          <rect x="10.5" y="15.5" width="3" height="3" fill="#D99B00" />
          <rect x="7.5" y="18.2" width="9" height="2.8" rx="1.4" fill="#D99B00" />
        </svg>
      );
    case "book":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 5.5C4.5 4.4 5.4 3.5 6.5 3.5H12V19.5H6.5C5.4 19.5 4.5 20.2 4.5 20.5V5.5Z" fill={color || "#FFFFFF"} opacity="0.9" />
          <path d="M19.5 5.5C19.5 4.4 18.6 3.5 17.5 3.5H12V19.5H17.5C18.6 19.5 19.5 20.2 19.5 20.5V5.5Z" fill={color || "#FFFFFF"} />
        </svg>
      );
    case "crown":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3.5 17.5L5.2 7.5L10 11.5L12 5.5L14 11.5L18.8 7.5L20.5 17.5H3.5Z" fill={color || "#FFFFFF"} stroke={color || "#FFFFFF"} strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="4" y="18.5" width="16" height="2.5" rx="1.25" fill={color || "#FFFFFF"} />
        </svg>
      );
    case "sparkle":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L14.4 9.6L21.5 12L14.4 14.4L12 21.5L9.6 14.4L2.5 12L9.6 9.6L12 2.5Z" fill={color || "#FFFFFF"} />
        </svg>
      );
    case "close":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke={color || "#64748B"} strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "copy":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="9" y="8" width="10" height="12" rx="2.5" fill="#2563EB" />
          <rect x="5" y="4" width="10" height="12" rx="2.5" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case "clock":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="13" r="8" stroke={color || "currentColor"} strokeWidth="2.2" />
          <path d="M12 9V13L14.8 14.8" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 3H14.5" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "alert":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M10.4 4.2C11.1 3 12.9 3 13.6 4.2L20.8 17C21.5 18.2 20.6 19.8 19.2 19.8H4.8C3.4 19.8 2.5 18.2 3.2 17L10.4 4.2Z" fill={color || "#F59E0B"} />
          <path d="M12 9.2V13.4" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="12" cy="16.4" r="1.25" fill="#FFFFFF" />
        </svg>
      );
    case "check-circle":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill={color || "#58CC02"} />
          <path d="M8 12.3L10.8 15L16.2 9.3" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "search":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" fill="#E0F2FE" stroke={color || "#2563EB"} strokeWidth="2.3" />
          <path d="M15.2 15.2L20 20" stroke={color || "#2563EB"} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "bulb":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.5C8.7 3.5 6 6.2 6 9.5C6 11.7 7.2 13.6 9 14.6V16.5C9 17.3 9.7 18 10.5 18H13.5C14.3 18 15 17.3 15 16.5V14.6C16.8 13.6 18 11.7 18 9.5C18 6.2 15.3 3.5 12 3.5Z" fill="#FFC800" />
          <rect x="9.5" y="19" width="5" height="2" rx="1" fill="#D97706" />
        </svg>
      );
    case "news":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="#EFF6FF" stroke={color || "#2563EB"} strokeWidth="2" />
          <rect x="6.5" y="7.5" width="6" height="4.5" rx="1" fill={color || "#2563EB"} />
          <path d="M14.5 8.5H17.5M14.5 11.5H17.5M6.5 15H17.5" stroke={color || "#2563EB"} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "link":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9.8 14.2L14.2 9.8M10.5 6.8L12.2 5.1C14 3.3 17 3.3 18.8 5.1C20.6 6.9 20.6 9.9 18.8 11.7L17.1 13.4M6.9 10.6L5.2 12.3C3.4 14.1 3.4 17.1 5.2 18.9C7 20.7 10 20.7 11.8 18.9L13.5 17.2" stroke={color || "#2563EB"} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case "calendar":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5.5" width="16" height="14.5" rx="3" fill="#EFF6FF" stroke={color || "#2563EB"} strokeWidth="2" />
          <path d="M4 10H20" stroke={color || "#2563EB"} strokeWidth="2" />
          <path d="M8.5 3.5V6.5M15.5 3.5V6.5" stroke={color || "#2563EB"} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="9" cy="14" r="1.4" fill={color || "#2563EB"} />
          <circle cx="15" cy="14" r="1.4" fill={color || "#2563EB"} />
        </svg>
      );
    case "image":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="#E0F2FE" stroke={color || "#1CB0F6"} strokeWidth="2" />
          <circle cx="8.5" cy="9.5" r="1.8" fill="#FFC800" />
          <path d="M5.5 17L10 12.5L13.5 16L16 13.5L19 17H5.5Z" fill={color || "#1CB0F6"} />
        </svg>
      );
    case "doc":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 4.5C6 3.9 6.4 3.5 7 3.5H14.5L18.5 7.5V19.5C18.5 20.1 18.1 20.5 17.5 20.5H7C6.4 20.5 6 20.1 6 19.5V4.5Z" fill="#EFF6FF" stroke={color || "#2563EB"} strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 11.5H15M9 15H13.5" stroke={color || "#2563EB"} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "phone":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="7" y="3" width="10" height="18" rx="2.5" fill={color || "#2563EB"} />
          <rect x="8.8" y="5.5" width="6.4" height="11" rx="1" fill="#DBEAFE" />
          <circle cx="12" cy="18.6" r="1" fill="#FFFFFF" />
        </svg>
      );
    case "wallet":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="6" width="17" height="12.5" rx="3" fill={color || "#2563EB"} />
          <rect x="6" y="9" width="5" height="3.5" rx="1" fill="#FFC800" />
          <path d="M3.5 14.5H20.5" stroke="#93C5FD" strokeWidth="1.6" />
        </svg>
      );
    case "course":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 6C4.5 4.9 5.4 4 6.5 4H12V19.5H6.5C5.4 19.5 4.5 20 4.5 20.5V6Z" fill={color || "#2563EB"} />
          <path d="M19.5 6C19.5 4.9 18.6 4 17.5 4H12V19.5H17.5C18.6 19.5 19.5 20 19.5 20.5V6Z" fill="#1CB0F6" />
          <path d="M14.5 4V10.5L16 9.3L17.5 10.5V4H14.5Z" fill="#FFC800" />
        </svg>
      );
    case "medal":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7.5 3.5H11L12.5 8H9L7.5 3.5ZM16.5 3.5H13L11.5 8H15L16.5 3.5Z" fill="#2563EB" />
          <circle cx="12" cy="14" r="6.5" fill={color || "#FFC800"} />
          <path d="M12 10.5L13 12.6L15.3 12.9L13.6 14.5L14 16.8L12 15.7L10 16.8L10.4 14.5L8.7 12.9L11 12.6L12 10.5Z" fill="#FFFFFF" />
        </svg>
      );
    case "target":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke={color || "#16A34A"} strokeWidth="2.2" />
          <circle cx="12" cy="12" r="4.8" stroke={color || "#16A34A"} strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2" fill={color || "#16A34A"} />
        </svg>
      );
    case "building":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.5L20 8H4L12 3.5Z" fill={color || "#2563EB"} />
          <path d="M6.5 10V17.5M10.2 10V17.5M13.8 10V17.5M17.5 10V17.5" stroke={color || "#2563EB"} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="4" y="17.5" width="16" height="2.8" rx="1.4" fill={color || "#2563EB"} />
        </svg>
      );
    case "chart-up":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 16.5L9.5 11L13.5 14.5L20 7.5" stroke={color || "#16A34A"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5H20V12" stroke={color || "#16A34A"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "chart-down":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7.5L9.5 13L13.5 9.5L20 16.5" stroke={color || "#DC2626"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 16.5H20V12" stroke={color || "#DC2626"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function BadgeIcon({ id, unlocked = false, size = 48 }) {
  const palette = {
    magang: { fill: "#2563EB", lip: "#1D4ED8", accent: "#93C5FD" },
    myth: { fill: "#FF4B4B", lip: "#DC2626", accent: "#FECACA" },
    master: { fill: "#FFC800", lip: "#D99B00", accent: "#FEF08A" },
    streak3: { fill: "#FF9600", lip: "#D97706", accent: "#FED7AA" },
    streak7: { fill: "#EF4444", lip: "#B91C1C", accent: "#FDE047" },
    deepfake: { fill: "#1CB0F6", lip: "#148EC9", accent: "#BAE6FD" },
    maha: { fill: "#7C3AED", lip: "#5B21B6", accent: "#FDE047" },
  };
  const p = unlocked
    ? palette[id] || palette.magang
    : { fill: "#E2E8F0", lip: "#CBD5E1", accent: "#94A3B8" };

  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path
        d="M28 5L47 13.5V27.5C47 38.5 38.8 47.2 28 51C17.2 47.2 9 38.5 9 27.5V13.5L28 5Z"
        fill={p.fill}
        stroke={p.lip}
        strokeWidth="3"
      />
      {unlocked ? (
        <path
          d="M28 15L31.4 22.1L39.2 23.2L33.5 28.6L34.9 36.4L28 32.7L21.1 36.4L22.5 28.6L16.8 23.2L24.6 22.1L28 15Z"
          fill={p.accent}
        />
      ) : (
        <g>
          <path d="M23 25V22.5C23 19.8 25.2 17.6 28 17.6C30.8 17.6 33 19.8 33 22.5V25" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="20" y="25" width="16" height="12" rx="3.5" fill="#94A3B8" />
        </g>
      )}
    </svg>
  );
}
