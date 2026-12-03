interface HeroTitle3DProps {
  text: string;
}

/**
 * Tipografia 3D metálica condensada e arqueada para o Hero,
 * inspirada em efeitos de extrusão metálica chanfrada e estilizada
 * exclusivamente nas cores oficiais do site (azul-noite, roxo, turquesa e verde-menta).
 */
export default function HeroTitle3D({ text }: HeroTitle3DProps) {
  const displayText = text.toUpperCase();

  // Camadas de extrusão 3D do fundo para a frente (roxo profundo -> violeta -> turquesa -> menta)
  const extrusionLayers = [
    { dy: 20, fill: "#060811", stroke: "#060811", strokeWidth: 10 },
    { dy: 18, fill: "#1A123D", stroke: "#1A123D", strokeWidth: 9 },
    { dy: 16, fill: "#281959", stroke: "#281959", strokeWidth: 8.5 },
    { dy: 14, fill: "#3D2480", stroke: "#3D2480", strokeWidth: 8 },
    { dy: 12, fill: "#5B36BA", stroke: "#5B36BA", strokeWidth: 7.5 },
    { dy: 10, fill: "#7C5CFA", stroke: "#7C5CFA", strokeWidth: 7 },
    { dy: 8, fill: "#38E8C6", stroke: "#38E8C6", strokeWidth: 6.5 },
    { dy: 6, fill: "#45E68D", stroke: "#45E68D", strokeWidth: 6 },
    { dy: 4, fill: "#13192E", stroke: "#080B14", strokeWidth: 5.5 },
    { dy: 2, fill: "#8B5CF6", stroke: "#A485FF", strokeWidth: 4.5 },
  ];

  const baseTextProps = {
    fontFamily: "var(--font-saira-condensed), Impact, 'Arial Narrow', sans-serif",
    fontWeight: 900,
    fontSize: 138,
    letterSpacing: "2px",
    textAnchor: "middle" as const,
  };

  return (
    <h1 className="animate-fade-up w-full max-w-[680px] select-none" aria-label={displayText}>
      <span className="sr-only">{displayText}</span>
      <svg
        viewBox="0 0 920 245"
        className="w-full h-auto overflow-visible drop-shadow-[0_14px_28px_rgba(8,11,20,0.9)]"
        role="img"
        aria-hidden="true"
      >
        <defs>
          {/* Arco suave superior inspirado na referência */}
          <path
            id="sheik-hero-arch"
            d="M 38 188 Q 460 118 882 188"
            fill="none"
          />

          {/* Face metálica escovada com reflexo frio nas cores do site */}
          <linearGradient id="sheik-chrome-face" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4F7FF" />
            <stop offset="22%" stopColor="#B8C7EA" />
            <stop offset="44%" stopColor="#FFFFFF" />
            <stop offset="62%" stopColor="#94A8D4" />
            <stop offset="82%" stopColor="#D8E5FF" />
            <stop offset="100%" stopColor="#38E8C6" />
          </linearGradient>

          {/* Borda chanfrada luminosa (roxo claro -> branco -> turquesa) */}
          <linearGradient id="sheik-bevel-rim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#38E8C6" />
          </linearGradient>

          {/* Textura sutil de aço escovado diagonal */}
          <pattern
            id="sheik-brushed-metal"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(28)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="10"
              stroke="#FFFFFF"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            <line
              x1="5"
              y1="0"
              x2="5"
              y2="10"
              stroke="#080B14"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </pattern>

          {/* Brilho ambiente roxo/turquesa atrás da extrusão */}
          <filter id="sheik-3d-glow" x="-15%" y="-25%" width="130%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Halo luminoso suave atrás da extrusão */}
        <g transform="translate(0, 14)" opacity="0.45" filter="url(#sheik-3d-glow)">
          <text
            {...baseTextProps}
            fill="#8B5CF6"
            stroke="#38E8C6"
            strokeWidth="6"
          >
            <textPath href="#sheik-hero-arch" startOffset="50%">
              {displayText}
            </textPath>
          </text>
        </g>

        {/* Pilha de extrusão 3D */}
        {extrusionLayers.map((layer) => (
          <g key={layer.dy} transform={`translate(0, ${layer.dy})`}>
            <text
              {...baseTextProps}
              fill={layer.fill}
              stroke={layer.stroke}
              strokeWidth={layer.strokeWidth}
              strokeLinejoin="round"
            >
              <textPath href="#sheik-hero-arch" startOffset="50%">
                {displayText}
              </textPath>
            </text>
          </g>
        ))}

        {/* Borda externa metálica chanfrada */}
        <text
          {...baseTextProps}
          fill="url(#sheik-chrome-face)"
          stroke="url(#sheik-bevel-rim)"
          strokeWidth="3.5"
          strokeLinejoin="miter"
        >
          <textPath href="#sheik-hero-arch" startOffset="50%">
            {displayText}
          </textPath>
        </text>

        {/* Sobreposição de textura metálica escovada na face frontal */}
        <text
          {...baseTextProps}
          fill="url(#sheik-brushed-metal)"
          stroke="none"
        >
          <textPath href="#sheik-hero-arch" startOffset="50%">
            {displayText}
          </textPath>
        </text>
      </svg>
    </h1>
  );
}
