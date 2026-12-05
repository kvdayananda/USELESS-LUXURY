import { useState } from "react";

const ASPECT_CLASSES = {
  square: "aspect-square",
  editorial: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
};

/**
 * Reusable premium visual component for USELESS™ product & editorial imagery.
 * Renders photographic src when available with graceful fallback to a uniform
 * 4:3 travertine/limestone editorial studio composition.
 */
export function LuxuryVisual({
  type = "box",
  src = "",
  alt = "USELESS™ luxury object",
  aspect = "editorial",
  eager = false,
  overlay = false,
  caption = "",
  className = "",
}) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(src) && !imgError;
  const aspectClass = ASPECT_CLASSES[aspect] || "";

  return (
    <figure
      className={`group relative overflow-hidden bg-[#EAE3D5] ${aspectClass} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          width={800}
          height={600}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
        />
      ) : (
        <div
          className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F2ECE0] via-[#E8E0D0] to-[#DDD3C0] transition-transform duration-700 ease-luxury group-hover:scale-105"
          aria-hidden="true"
        >
          {/* Soft studio directional light */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.65),transparent_60%)]" />

          <svg
            viewBox="0 0 320 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-10 h-full w-full"
          >
            {/* Travertine studio plinth */}
            <rect x="44" y="182" width="232" height="22" fill="#D5CBB7" />
            <line x1="44" y1="182" x2="276" y2="182" stroke="#B69A65" strokeOpacity="0.45" strokeWidth="1" />
            {/* Soft contact shadow */}
            <ellipse cx="164" cy="182" rx="58" ry="6" fill="#171713" fillOpacity="0.14" />

            {type === "bottle" && (
              <g>
                {/* Bottled Silence */}
                <rect x="142" y="48" width="36" height="16" rx="2" fill="#B69A65" />
                <rect x="149" y="64" width="22" height="16" fill="#171713" fillOpacity="0.08" stroke="#171713" strokeOpacity="0.35" strokeWidth="1.2" />
                <path
                  d="M126 94C126 83 137 80 149 80H171C183 80 194 83 194 94V174C194 179 189 182 184 182H136C131 182 126 179 126 174V94Z"
                  fill="#FFFFFF"
                  fillOpacity="0.55"
                  stroke="#171713"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <rect x="139" y="112" width="42" height="36" fill="#F4F0E8" stroke="#B69A65" strokeWidth="1" />
                <line x1="148" y1="126" x2="172" y2="126" stroke="#171713" strokeWidth="1.2" />
                <line x1="152" y1="134" x2="168" y2="134" stroke="#73765B" strokeWidth="1" />
              </g>
            )}

            {type === "canister" && (
              <g>
                {/* Premium Air */}
                <ellipse cx="160" cy="68" rx="38" ry="10" fill="#B69A65" />
                <path
                  d="M122 68V172C122 177.5 139 182 160 182C181 182 198 177.5 198 172V68"
                  fill="#25251F"
                  stroke="#171713"
                  strokeWidth="1.4"
                />
                <ellipse cx="160" cy="68" rx="16" ry="4.5" fill="#171713" />
                <line x1="122" y1="108" x2="198" y2="108" stroke="#B69A65" strokeOpacity="0.6" strokeWidth="1" />
                <line x1="122" y1="146" x2="198" y2="146" stroke="#B69A65" strokeOpacity="0.6" strokeWidth="1" />
                <circle cx="160" cy="127" r="4" fill="#B69A65" />
              </g>
            )}

            {type === "umbrella" && (
              <g>
                {/* Invisible Umbrella */}
                <path
                  d="M78 106C92 68 124 52 160 52C196 52 228 68 242 106"
                  stroke="#171713"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
                <line x1="160" y1="46" x2="160" y2="168" stroke="#B69A65" strokeWidth="2.5" />
                <path
                  d="M160 168C160 180 176 180 176 168"
                  stroke="#171713"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="160" cy="44" r="3.5" fill="#171713" />
              </g>
            )}

            {type === "notebook" && (
              <g>
                {/* Unfinished Notebook */}
                <rect x="108" y="56" width="104" height="126" rx="2" fill="#FFFFFF" stroke="#171713" strokeOpacity="0.5" strokeWidth="1.4" />
                <rect x="108" y="56" width="16" height="126" fill="#25251F" />
                <rect x="136" y="78" width="54" height="22" fill="#F4F0E8" stroke="#B69A65" strokeWidth="1" />
                <line x1="144" y1="89" x2="182" y2="89" stroke="#171713" strokeWidth="1" />
                <path d="M212 130L184 182" stroke="#73765B" strokeWidth="1.5" strokeDasharray="3 3" />
              </g>
            )}

            {type === "box" && (
              <g>
                {/* Nothing Box */}
                <polygon
                  points="160,54 222,86 222,150 160,182 98,150 98,86"
                  fill="#171713"
                  stroke="#B69A65"
                  strokeWidth="1.5"
                />
                <polyline points="98,86 160,118 222,86" stroke="#B69A65" strokeWidth="1.2" />
                <line x1="160" y1="118" x2="160" y2="182" stroke="#B69A65" strokeWidth="1.2" />
                <circle cx="160" cy="86" r="3" fill="#B69A65" />
              </g>
            )}

            {type === "shadow" && (
              <g>
                {/* Portable Shadow */}
                <circle cx="146" cy="116" r="46" fill="#171713" />
                <circle cx="176" cy="124" r="42" fill="#25251F" stroke="#B69A65" strokeWidth="1.5" />
                <circle cx="176" cy="124" r="6" fill="#B69A65" />
              </g>
            )}
          </svg>
        </div>
      )}

      {overlay && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/65 via-transparent to-transparent"
        />
      )}

      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-20 px-4 py-3 text-xs font-medium text-background">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
