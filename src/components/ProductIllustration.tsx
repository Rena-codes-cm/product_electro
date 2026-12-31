import type { GalleryView, IllustrationKey } from '../types';

interface ProductIllustrationProps {
  illustration: IllustrationKey;
  title: string;
  view?: GalleryView;
  className?: string;
}

function renderArtwork(key: IllustrationKey, uid: string) {
  switch (key) {
    case 'over-ear-headphones':
      return (
        <g>
          <ellipse cx="160" cy="252" rx="72" ry="12" fill="#1C1C1E" opacity="0.12" />
          {/* Headband outer arch */}
          <path
            d="M84 166 C84 82, 236 82, 236 166"
            fill="none"
            stroke="#272628"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M90 156 C94 92, 226 92, 230 156"
            fill="none"
            stroke="#B8975A"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Brushed yokes */}
          <path d="M84 164 L84 196 M236 164 L236 196" stroke="#B8975A" strokeWidth="5" strokeLinecap="round" />
          {/* Left cup */}
          <rect x="64" y="176" width="38" height="72" rx="19" fill={`url(#metal-${uid})`} stroke="#B8975A" strokeWidth="1" strokeOpacity="0.4" />
          <rect x="94" y="180" width="16" height="64" rx="8" fill="#1C1C1E" />
          <line x1="77" y1="196" x2="77" y2="228" stroke="#B8975A" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
          {/* Right cup */}
          <rect x="218" y="176" width="38" height="72" rx="19" fill={`url(#metal-${uid})`} stroke="#B8975A" strokeWidth="1" strokeOpacity="0.4" />
          <rect x="210" y="180" width="16" height="64" rx="8" fill="#1C1C1E" />
          <line x1="243" y1="196" x2="243" y2="228" stroke="#B8975A" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
          {/* Gold hinge pins */}
          <circle cx="84" cy="186" r="3" fill="#D1B681" />
          <circle cx="236" cy="186" r="3" fill="#D1B681" />
        </g>
      );

    case 'wireless-earbuds':
      return (
        <g>
          <ellipse cx="160" cy="242" rx="86" ry="12" fill="#1C1C1E" opacity="0.12" />
          {/* Open pebble case */}
          <rect x="88" y="142" width="144" height="96" rx="44" fill={`url(#ivory-${uid})`} stroke="#C9BFA9" strokeWidth="1.5" />
          <path d="M88 182 Q160 194 232 182" fill="none" stroke="#B8975A" strokeWidth="1.5" opacity="0.65" />
          {/* Open inner well */}
          <path d="M106 142 C106 96, 214 96, 214 142" fill="#E8E1D4" stroke="#C9BFA9" strokeWidth="1.5" />
          <ellipse cx="160" cy="142" rx="46" ry="12" fill="#2A2827" opacity="0.88" />
          {/* Subtle charging LED */}
          <circle cx="160" cy="208" r="2.6" fill="#B8975A" />
          {/* Left earbud hovering cleanly */}
          <g transform="translate(116, 108)">
            <ellipse cx="18" cy="18" rx="15" ry="12" fill="#FAF8F5" stroke="#C9BFA9" strokeWidth="1.2" />
            <rect x="16" y="24" width="8" height="32" rx="4" fill="#F0EAE0" stroke="#C9BFA9" strokeWidth="1.2" />
            <circle cx="20" cy="52" r="2.2" fill="#B8975A" />
          </g>
          {/* Right earbud hovering cleanly */}
          <g transform="translate(168, 108)">
            <ellipse cx="18" cy="18" rx="15" ry="12" fill="#FAF8F5" stroke="#C9BFA9" strokeWidth="1.2" />
            <rect x="12" y="24" width="8" height="32" rx="4" fill="#F0EAE0" stroke="#C9BFA9" strokeWidth="1.2" />
            <circle cx="16" cy="52" r="2.2" fill="#B8975A" />
          </g>
        </g>
      );

    case 'portable-speaker':
      return (
        <g>
          <ellipse cx="160" cy="252" rx="76" ry="12" fill="#1C1C1E" opacity="0.14" />
          {/* Body cylinder */}
          <rect x="94" y="96" width="132" height="152" rx="22" fill={`url(#linen-${uid})`} stroke="#C7BAA4" strokeWidth="1.4" />
          {/* Top brass plate */}
          <ellipse cx="160" cy="100" rx="64" ry="14" fill="#2A2827" stroke="#B8975A" strokeWidth="1.5" />
          <ellipse cx="160" cy="99" rx="22" ry="6" fill="#B8975A" opacity="0.9" />
          {/* Subtle woven texture lines */}
          {Array.from({ length: 11 }).map((_, idx) => (
            <line
              key={idx}
              x1="104"
              y1={126 + idx * 10}
              x2="216"
              y2={126 + idx * 10}
              stroke="#B9AE9A"
              strokeWidth="1"
              strokeDasharray="3 5"
              opacity="0.7"
            />
          ))}
          {/* Base trim */}
          <rect x="94" y="232" width="132" height="16" rx="8" fill="#272628" />
          <line x1="126" y1="240" x2="194" y2="240" stroke="#B8975A" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
        </g>
      );

    case 'studio-soundbar':
      return (
        <g>
          <ellipse cx="160" cy="212" rx="118" ry="10" fill="#1C1C1E" opacity="0.12" />
          {/* Rear shadow shelf */}
          <rect x="38" y="142" width="244" height="60" rx="14" fill={`url(#metal-${uid})`} stroke="#454341" strokeWidth="1.2" />
          {/* Grille linework */}
          {Array.from({ length: 24 }).map((_, idx) => (
            <line
              key={idx}
              x1={56 + idx * 9}
              y1="154"
              x2={56 + idx * 9}
              y2="190"
              stroke="#8A8275"
              strokeWidth="1"
              opacity="0.45"
            />
          ))}
          {/* Subtle gold top strip */}
          <line x1="56" y1="142" x2="264" y2="142" stroke="#B8975A" strokeWidth="2" opacity="0.8" />
          {/* Minimal feet */}
          <rect x="66" y="200" width="26" height="6" rx="3" fill="#B8975A" opacity="0.85" />
          <rect x="228" y="200" width="26" height="6" rx="3" fill="#B8975A" opacity="0.85" />
          {/* Center dot indicator */}
          <circle cx="160" cy="172" r="2.2" fill="#D1B681" />
        </g>
      );

    case 'chronograph-watch':
      return (
        <g>
          <ellipse cx="160" cy="260" rx="48" ry="9" fill="#1C1C1E" opacity="0.13" />
          {/* Leather straps */}
          <rect x="134" y="48" width="52" height="72" rx="8" fill="#5A4535" />
          <rect x="134" y="198" width="52" height="62" rx="8" fill="#5A4535" />
          {/* Stitching */}
          <line x1="140" y1="56" x2="140" y2="112" stroke="#8C6E52" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="180" y1="56" x2="180" y2="112" stroke="#8C6E52" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="140" y1="204" x2="140" y2="250" stroke="#8C6E52" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="180" y1="204" x2="180" y2="250" stroke="#8C6E52" strokeWidth="1" strokeDasharray="3 3" />
          {/* Lugs */}
          <rect x="128" y="106" width="8" height="16" rx="2" fill="#C9C3B9" />
          <rect x="184" y="106" width="8" height="16" rx="2" fill="#C9C3B9" />
          <rect x="128" y="196" width="8" height="16" rx="2" fill="#C9C3B9" />
          <rect x="184" y="196" width="8" height="16" rx="2" fill="#C9C3B9" />
          {/* Crown */}
          <rect x="210" y="152" width="10" height="16" rx="3" fill="#B8975A" />
          {/* Bezel & Dial */}
          <circle cx="160" cy="160" r="54" fill={`url(#steel-${uid})`} stroke="#B8975A" strokeWidth="1.5" />
          <circle cx="160" cy="160" r="46" fill="#1C1C1E" />
          {/* Hour markers */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const r1 = i % 3 === 0 ? 33 : 36;
            const r2 = 40;
            return (
              <line
                key={i}
                x1={160 + r1 * Math.sin(angle)}
                y1={160 - r1 * Math.cos(angle)}
                x2={160 + r2 * Math.sin(angle)}
                y2={160 - r2 * Math.cos(angle)}
                stroke={i % 3 === 0 ? '#D1B681' : '#8A8479'}
                strokeWidth={i % 3 === 0 ? '2' : '1.2'}
                strokeLinecap="round"
              />
            );
          })}
          {/* Watch hands */}
          <line x1="160" y1="160" x2="144" y2="140" stroke="#FAF8F5" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="160" y1="160" x2="182" y2="144" stroke="#FAF8F5" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="160" y1="160" x2="160" y2="188" stroke="#B8975A" strokeWidth="1" strokeLinecap="round" />
          <circle cx="160" cy="160" r="3" fill="#B8975A" />
        </g>
      );

    case 'slim-band':
      return (
        <g>
          <ellipse cx="160" cy="248" rx="68" ry="11" fill="#1C1C1E" opacity="0.12" />
          {/* Woven loop band */}
          <path
            d="M110 86 C110 56, 210 56, 210 86 L210 214 C210 244, 110 244, 110 214 Z"
            fill="none"
            stroke="#9E8E78"
            strokeWidth="26"
          />
          <path
            d="M110 86 C110 56, 210 56, 210 86 L210 214 C210 244, 110 244, 110 214 Z"
            fill="none"
            stroke="#FAF8F5"
            strokeWidth="1.5"
            strokeDasharray="2 7"
            opacity="0.45"
          />
          {/* Brushed sensor clasp */}
          <rect x="132" y="136" width="56" height="44" rx="10" fill={`url(#metal-${uid})`} stroke="#B8975A" strokeWidth="1.5" />
          <line x1="146" y1="158" x2="174" y2="158" stroke="#D1B681" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );

    case 'ceramic-ring':
      return (
        <g>
          <ellipse cx="160" cy="238" rx="66" ry="12" fill="#1C1C1E" opacity="0.14" />
          {/* Rear inner arc */}
          <ellipse cx="160" cy="148" rx="58" ry="44" fill="none" stroke="#856834" strokeWidth="20" opacity="0.7" />
          {/* Main ring chamfer */}
          <ellipse cx="160" cy="156" rx="62" ry="48" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="24" />
          {/* Inner dark resin sensor wall */}
          <ellipse cx="160" cy="156" rx="51" ry="37" fill="none" stroke="#1C1C1E" strokeWidth="4" />
          {/* Subtle gold highlight */}
          <path d="M108 176 A 62 48 0 0 0 212 176" fill="none" stroke="#FAF8F5" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          {/* Tiny sensor pips */}
          <circle cx="144" cy="192" r="2.2" fill="#B8975A" />
          <circle cx="160" cy="195" r="2.2" fill="#B8975A" />
          <circle cx="176" cy="192" r="2.2" fill="#B8975A" />
        </g>
      );

    case 'gan-wall-charger':
      return (
        <g>
          <ellipse cx="160" cy="244" rx="70" ry="12" fill="#1C1C1E" opacity="0.12" />
          {/* Main block body */}
          <rect x="96" y="88" width="128" height="140" rx="22" fill={`url(#ivory-${uid})`} stroke="#C7BAA4" strokeWidth="1.5" />
          {/* Side brass accent */}
          <rect x="96" y="192" width="128" height="18" fill="#B8975A" opacity="0.18" />
          <line x1="96" y1="192" x2="224" y2="192" stroke="#B8975A" strokeWidth="1.4" opacity="0.7" />
          {/* Folded prongs silhouette */}
          <rect x="130" y="72" width="14" height="18" rx="4" fill="#A59C8F" />
          <rect x="176" y="72" width="14" height="18" rx="4" fill="#A59C8F" />
          {/* Front port plate */}
          <rect x="128" y="114" width="64" height="58" rx="10" fill="#232224" />
          <rect x="145" y="125" width="30" height="7" rx="3.5" fill="#B8975A" />
          <rect x="145" y="140" width="30" height="7" rx="3.5" fill="#B8975A" />
          <rect x="142" y="155" width="36" height="8" rx="2" fill="#8C877E" />
          {/* Tiny indicator LED */}
          <circle cx="160" cy="212" r="2.2" fill="#B8975A" />
        </g>
      );

    case 'magnetic-dock':
      return (
        <g>
          <ellipse cx="160" cy="252" rx="92" ry="12" fill="#1C1C1E" opacity="0.14" />
          {/* Weighted base */}
          <rect x="78" y="216" width="164" height="28" rx="10" fill={`url(#metal-${uid})`} stroke="#B8975A" strokeWidth="1" strokeOpacity="0.45" />
          {/* Recessed Qi pad */}
          <ellipse cx="204" cy="218" rx="24" ry="5" fill="#B8975A" opacity="0.35" />
          {/* Angled oak/brass stand stem */}
          <path d="M126 218 L142 126 L160 126 L146 218 Z" fill="#9A7E54" />
          {/* Magnetic phone disc */}
          <ellipse cx="136" cy="118" rx="44" ry="44" fill="#232224" stroke="#B8975A" strokeWidth="2.5" />
          <circle cx="136" cy="118" r="28" fill="none" stroke="#FAF8F5" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
          <rect x="132" y="152" width="8" height="16" rx="2" fill="#B8975A" opacity="0.85" />
          {/* Watch arm */}
          <path d="M150 156 L216 142" stroke="#2D2C2F" strokeWidth="8" strokeLinecap="round" />
          <circle cx="218" cy="140" r="18" fill="#2A2827" stroke="#B8975A" strokeWidth="1.5" />
          <circle cx="218" cy="140" r="8" fill="#D1B681" opacity="0.55" />
        </g>
      );

    case 'slim-power-bank':
      return (
        <g>
          <ellipse cx="160" cy="252" rx="68" ry="11" fill="#1C1C1E" opacity="0.12" />
          {/* Alabaster chassis */}
          <rect x="104" y="64" width="112" height="180" rx="20" fill={`url(#ivory-${uid})`} stroke="#C7BAA4" strokeWidth="1.5" />
          {/* Side edge depth */}
          <rect x="206" y="72" width="10" height="164" rx="5" fill="#DDD5C7" />
          {/* Soft fabric-touch recess */}
          <rect x="120" y="92" width="76" height="122" rx="12" fill="#EFEAE1" stroke="#D9D0C1" strokeWidth="1" />
          {/* Brass lanyard loop */}
          <path d="M148 64 L148 48 C148 38, 172 38, 172 48 L172 64" fill="none" stroke="#B8975A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Four warm battery LED dots */}
          <circle cx="144" cy="194" r="2.6" fill="#B8975A" />
          <circle cx="154" cy="194" r="2.6" fill="#B8975A" />
          <circle cx="164" cy="194" r="2.6" fill="#B8975A" />
          <circle cx="174" cy="194" r="2.6" fill="#D1C7B7" />
        </g>
      );

    case 'desk-lamp':
      return (
        <g>
          <ellipse cx="160" cy="256" rx="74" ry="11" fill="#1C1C1E" opacity="0.13" />
          {/* Warm light halo */}
          <circle cx="160" cy="118" r="76" fill={`url(#glow-${uid})`} />
          {/* Brass stem */}
          <rect x="154" y="138" width="12" height="96" fill={`url(#gold-${uid})`} />
          {/* Weighted base */}
          <rect x="108" y="232" width="104" height="18" rx="9" fill={`url(#gold-${uid})`} />
          {/* Rotary brass dimmer ring */}
          <rect x="148" y="218" width="24" height="8" rx="4" fill="#856834" />
          {/* Opal glass dome */}
          <ellipse cx="160" cy="116" rx="52" ry="44" fill="#FFFBF2" stroke="#E6D9BE" strokeWidth="1.5" />
          <ellipse cx="160" cy="156" rx="34" ry="6" fill="#B8975A" opacity="0.8" />
        </g>
      );

    case 'air-purifier':
      return (
        <g>
          <ellipse cx="160" cy="254" rx="74" ry="12" fill="#1C1C1E" opacity="0.13" />
          {/* Matte body */}
          <rect x="102" y="70" width="116" height="178" rx="18" fill={`url(#ivory-${uid})`} stroke="#C7BAA4" strokeWidth="1.5" />
          {/* Top exhaust grill */}
          <ellipse cx="160" cy="76" rx="56" ry="12" fill="#2A2827" />
          <ellipse cx="160" cy="76" rx="38" ry="7" fill="none" stroke="#B8975A" strokeWidth="1.2" opacity="0.8" />
          <ellipse cx="160" cy="76" rx="20" ry="3.5" fill="none" stroke="#8C8476" strokeWidth="1" />
          {/* 360 degree intake perforations */}
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 9 }).map((__, col) => (
              <circle
                key={`${row}-${col}`}
                cx={118 + col * 10.5}
                cy={158 + row * 13}
                r="2.1"
                fill="#2D2C29"
                opacity="0.45"
              />
            )),
          )}
          {/* Subtle brass collar */}
          <line x1="102" y1="128" x2="218" y2="128" stroke="#B8975A" strokeWidth="1.5" opacity="0.7" />
          <circle cx="160" cy="108" r="3" fill="#B8975A" />
        </g>
      );

    case 'climate-sensor':
      return (
        <g>
          <ellipse cx="160" cy="242" rx="72" ry="11" fill="#1C1C1E" opacity="0.12" />
          {/* Kickstand behind */}
          <path d="M210 198 L234 236 L206 236" fill="none" stroke="#A89C8A" strokeWidth="6" strokeLinejoin="round" />
          {/* Chamfered ivory bezel */}
          <rect x="88" y="88" width="144" height="144" rx="22" fill={`url(#ivory-${uid})`} stroke="#C7BAA4" strokeWidth="1.5" />
          {/* Matte e-ink screen */}
          <rect x="104" y="104" width="112" height="112" rx="12" fill="#EAE6DC" stroke="#CFC7B8" strokeWidth="1" />
          {/* Abstract e-ink readout bars (minimalist, clean) */}
          <text
            x="160"
            y="156"
            textAnchor="middle"
            fontFamily="Playfair Display, Georgia, serif"
            fontSize="36"
            fill="#1C1C1E"
          >
            23°
          </text>
          <line x1="124" y1="172" x2="196" y2="172" stroke="#B8975A" strokeWidth="1.2" />
          <text
            x="160"
            y="194"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="13"
            fill="#57534E"
          >
            48% RH
          </text>
        </g>
      );

    case 'laptop-stand':
      return (
        <g>
          <ellipse cx="160" cy="242" rx="96" ry="11" fill="#1C1C1E" opacity="0.12" />
          {/* Rear support pillar */}
          <path d="M206 230 L226 112 L202 112 L182 230 Z" fill="#A9A094" />
          {/* Bottom base plate */}
          <polygon points="74,232 236,232 216,216 94,216" fill={`url(#steel-${uid})`} stroke="#B8975A" strokeWidth="1" strokeOpacity="0.5" />
          {/* Top tilted tray */}
          <polygon points="84,158 242,102 252,118 94,174" fill={`url(#steel-${uid})`} stroke="#8C8376" strokeWidth="1.2" />
          {/* Front lip silicone stopper */}
          <path d="M84 158 L78 144 L90 140 L94 156 Z" fill="#B8975A" />
        </g>
      );

    case 'cable-pouch':
      return (
        <g>
          <ellipse cx="160" cy="238" rx="94" ry="12" fill="#1C1C1E" opacity="0.14" />
          {/* Structured canvas pouch */}
          <rect x="64" y="102" width="192" height="124" rx="22" fill={`url(#espresso-${uid})`} stroke="#4D3D2D" strokeWidth="1.5" />
          {/* Matte zipper track */}
          <path d="M72 134 Q160 116 248 134" fill="none" stroke="#B8975A" strokeWidth="2.5" strokeDasharray="3 3" />
          {/* Zipper pull */}
          <rect x="192" y="122" width="22" height="9" rx="3" fill="#B8975A" transform="rotate(8 192 122)" />
          {/* Front slip pocket seam */}
          <path d="M82 172 L238 172" stroke="#786149" strokeWidth="1.4" opacity="0.85" />
          {/* Embossed subtle tag */}
          <rect x="132" y="192" width="56" height="14" rx="3" fill="#2E241C" stroke="#B8975A" strokeWidth="1" strokeOpacity="0.65" />
        </g>
      );

    case 'usb-hub':
      return (
        <g>
          <ellipse cx="160" cy="220" rx="102" ry="11" fill="#1C1C1E" opacity="0.13" />
          {/* Braided tether cord */}
          <path
            d="M214 166 C252 166, 266 132, 232 108 C210 92, 186 104, 174 100"
            fill="none"
            stroke="#595550"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="150" y="90" width="28" height="18" rx="4" fill="#B8975A" />
          <rect x="138" y="94" width="12" height="10" rx="2" fill="#C9C3B9" />
          {/* Main machined aluminium hub body */}
          <rect x="54" y="144" width="166" height="44" rx="10" fill={`url(#metal-${uid})`} stroke="#B8975A" strokeWidth="1.2" strokeOpacity="0.55" />
          {/* Front ports */}
          <rect x="74" y="162" width="22" height="8" rx="2" fill="#121214" />
          <rect x="106" y="162" width="22" height="8" rx="2" fill="#121214" />
          <rect x="138" y="163" width="16" height="6" rx="3" fill="#B8975A" />
          <rect x="166" y="163" width="26" height="6" rx="1.5" fill="#121214" />
          <circle cx="204" cy="166" r="2.2" fill="#D1B681" />
        </g>
      );
  }
}

export function ProductIllustration({
  illustration,
  title,
  view = 'primary',
  className = '',
}: ProductIllustrationProps) {
  const uid = `${illustration}-${view}`;

  const viewTransform =
    view === 'profile'
      ? 'translate(160, 152) scale(1.16) rotate(-5) translate(-160, -152)'
      : view === 'detail'
        ? 'translate(160, 160) scale(1.42) translate(-160, -148)'
        : undefined;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#F2EEE7] dark:bg-[#1E1E21] ${className}`}
    >
      <svg
        viewBox="0 0 320 300"
        role="img"
        aria-label={title}
        className="w-full h-full select-none transition-transform duration-300 ease-out"
      >
        <defs>
          <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E9C985" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#E9C985" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`metal-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B3A3D" />
            <stop offset="100%" stopColor="#1E1E20" />
          </linearGradient>
          <linearGradient id={`steel-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2DDD3" />
            <stop offset="100%" stopColor="#B8B0A3" />
          </linearGradient>
          <linearGradient id={`ivory-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDFBF7" />
            <stop offset="100%" stopColor="#E9E1D3" />
          </linearGradient>
          <linearGradient id={`linen-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8E1D5" />
            <stop offset="100%" stopColor="#CFC4B2" />
          </linearGradient>
          <linearGradient id={`gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8BD85" />
            <stop offset="50%" stopColor="#B8975A" />
            <stop offset="100%" stopColor="#8B6E39" />
          </linearGradient>
          <linearGradient id={`espresso-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6B5641" />
            <stop offset="100%" stopColor="#3E3024" />
          </linearGradient>
        </defs>

        {/* Subtle architectural plinth backdrop */}
        {view === 'profile' && (
          <circle cx="160" cy="152" r="108" fill="none" stroke="#B8975A" strokeWidth="1" strokeOpacity="0.22" />
        )}
        {view === 'detail' && (
          <rect x="28" y="28" width="264" height="244" rx="18" fill="none" stroke="#B8975A" strokeWidth="1" strokeOpacity="0.25" />
        )}

        <g transform={viewTransform}>{renderArtwork(illustration, uid)}</g>
      </svg>
    </div>
  );
}
