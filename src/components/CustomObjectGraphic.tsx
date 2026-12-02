import { useId, type ReactElement } from 'react';
import {
  CUSTOM_THEMES,
  type CustomThemeKey,
  sanitizeCustomImageUrl,
} from '../logic/customAnimationLogic';

interface CustomObjectSvgProps {
  theme: CustomThemeKey;
  customImageUrl?: string;
  x: number;
  y: number;
  size: number;
  overrideColor?: string;
  overrideStroke?: string;
}

/**
 * Renders either the user-uploaded image OR a recognizable hand-crafted SVG illustration
 * for the selected object theme at exact SVG coordinates (x, y, size).
 */
export function CustomObjectSvg({
  theme,
  customImageUrl,
  x,
  y,
  size,
  overrideColor,
  overrideStroke,
}: CustomObjectSvgProps): ReactElement {
  const clipId = useId().replace(/:/g, '');
  const safeImage = sanitizeCustomImageUrl(customImageUrl);
  const meta = CUSTOM_THEMES[theme];
  const fill = overrideColor ?? meta.primaryColor;
  const stroke = overrideStroke ?? meta.strokeColor;

  if (safeImage) {
    return (
      <g>
        <defs>
          <clipPath id={`clip-${clipId}`}>
            <rect x={x} y={y} width={size} height={size} rx={Math.max(3, size * 0.22)} />
          </clipPath>
        </defs>
        <image
          href={safeImage}
          x={x}
          y={y}
          width={size}
          height={size}
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#clip-${clipId})`}
        />
        <rect
          x={x}
          y={y}
          width={size}
          height={size}
          rx={Math.max(3, size * 0.22)}
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
        />
      </g>
    );
  }

  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size * 0.42;

  switch (theme) {
    case 'buku':
      return (
        <g>
          <rect
            x={x + size * 0.12}
            y={y + size * 0.1}
            width={size * 0.76}
            height={size * 0.8}
            rx={size * 0.12}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.3"
          />
          <rect
            x={x + size * 0.26}
            y={y + size * 0.16}
            width={size * 0.56}
            height={size * 0.68}
            rx={size * 0.06}
            fill="#FFFFFF"
            opacity="0.92"
          />
          <line
            x1={x + size * 0.36}
            y1={y + size * 0.36}
            x2={x + size * 0.72}
            y2={y + size * 0.36}
            stroke={fill}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <line
            x1={x + size * 0.36}
            y1={y + size * 0.56}
            x2={x + size * 0.66}
            y2={y + size * 0.56}
            stroke={fill}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      );

    case 'permen':
      return (
        <g>
          <polygon
            points={`${x + size * 0.06},${cy - size * 0.18} ${x + size * 0.26},${cy} ${x + size * 0.06},${cy + size * 0.18}`}
            fill={fill}
            stroke={stroke}
            strokeWidth="1"
          />
          <polygon
            points={`${x + size * 0.94},${cy - size * 0.18} ${x + size * 0.74},${cy} ${x + size * 0.94},${cy + size * 0.18}`}
            fill={fill}
            stroke={stroke}
            strokeWidth="1"
          />
          <circle cx={cx} cy={cy} r={size * 0.29} fill={fill} stroke={stroke} strokeWidth="1.3" />
          <path
            d={`M ${cx - size * 0.14} ${cy - size * 0.12} Q ${cx} ${cy} ${cx + size * 0.14} ${cy + size * 0.12}`}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );

    case 'jeruk':
      return (
        <g>
          <circle cx={cx} cy={cy + size * 0.06} r={size * 0.36} fill={fill} stroke={stroke} strokeWidth="1.3" />
          <ellipse
            cx={cx + size * 0.1}
            cy={y + size * 0.18}
            rx={size * 0.16}
            ry={size * 0.09}
            fill="#16A34A"
            transform={`rotate(-22 ${cx + size * 0.1} ${y + size * 0.18})`}
          />
          <circle cx={cx - size * 0.12} cy={cy - size * 0.04} r={size * 0.07} fill="#FED7AA" opacity="0.8" />
        </g>
      );

    case 'apel':
      return (
        <g>
          <path
            d={`M ${cx} ${y + size * 0.3} C ${cx - size * 0.25} ${y + size * 0.18}, ${x + size * 0.12} ${cy - size * 0.05}, ${x + size * 0.16} ${cy + size * 0.18} C ${x + size * 0.2} ${y + size * 0.88}, ${cx - size * 0.04} ${y + size * 0.9}, ${cx} ${y + size * 0.82} C ${cx + size * 0.04} ${y + size * 0.9}, ${x + size * 0.8} ${y + size * 0.88}, ${x + size * 0.84} ${cy + size * 0.18} C ${x + size * 0.88} ${cy - size * 0.05}, ${cx + size * 0.25} ${y + size * 0.18}, ${cx} ${y + size * 0.3} Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <line
            x1={cx}
            y1={y + size * 0.12}
            x2={cx}
            y2={y + size * 0.32}
            stroke="#78350F"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <ellipse cx={cx + size * 0.14} cy={y + size * 0.18} rx={size * 0.14} ry={size * 0.07} fill="#16A34A" />
        </g>
      );

    case 'kelereng':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.3" />
          <path
            d={`M ${cx - r * 0.55} ${cy + r * 0.25} Q ${cx} ${cy - r * 0.65} ${cx + r * 0.55} ${cy + r * 0.1}`}
            fill="none"
            stroke="#CCFBF1"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx={cx - r * 0.3} cy={cy - r * 0.32} r={r * 0.18} fill="#FFFFFF" opacity="0.85" />
        </g>
      );

    case 'roti':
      return (
        <g>
          <path
            d={`M ${x + size * 0.12} ${y + size * 0.78} L ${x + size * 0.12} ${cy} Q ${x + size * 0.12} ${y + size * 0.2} ${cx} ${y + size * 0.2} Q ${x + size * 0.88} ${y + size * 0.2} ${x + size * 0.88} ${cy} L ${x + size * 0.88} ${y + size * 0.78} Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.3"
          />
          <line x1={cx - size * 0.14} y1={y + size * 0.38} x2={cx - size * 0.02} y2={y + size * 0.54} stroke="#FEF3C7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1={cx + size * 0.06} y1={y + size * 0.38} x2={cx + size * 0.18} y2={y + size * 0.54} stroke="#FEF3C7" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );

    case 'pensil':
      return (
        <g transform={`rotate(-35 ${cx} ${cy})`}>
          <rect
            x={cx - size * 0.14}
            y={y + size * 0.22}
            width={size * 0.28}
            height={size * 0.52}
            rx="1.5"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <rect
            x={cx - size * 0.14}
            y={y + size * 0.12}
            width={size * 0.28}
            height={size * 0.12}
            rx="1.5"
            fill="#FDA4AF"
            stroke="#BE123C"
            strokeWidth="1"
          />
          <polygon
            points={`${cx - size * 0.14},${y + size * 0.74} ${cx + size * 0.14},${y + size * 0.74} ${cx},${y + size * 0.94}`}
            fill="#FDE68A"
            stroke={stroke}
            strokeWidth="1.1"
          />
          <polygon
            points={`${cx - size * 0.05},${y + size * 0.86} ${cx + size * 0.05},${y + size * 0.86} ${cx},${y + size * 0.94}`}
            fill="#1E293B"
          />
        </g>
      );

    case 'stiker': {
      const outer = size * 0.44;
      const inner = size * 0.19;
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const ang = (Math.PI / 5) * i - Math.PI / 2;
        pts.push(`${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`);
      }
      return (
        <polygon
          points={pts.join(' ')}
          fill={fill}
          stroke={stroke}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      );
    }

    case 'krayon':
      return (
        <g transform={`rotate(-30 ${cx} ${cy})`}>
          <rect
            x={cx - size * 0.16}
            y={y + size * 0.34}
            width={size * 0.32}
            height={size * 0.54}
            rx="2"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <rect x={cx - size * 0.16} y={y + size * 0.45} width={size * 0.32} height={size * 0.09} fill="#1E293B" opacity="0.6" />
          <rect x={cx - size * 0.16} y={y + size * 0.68} width={size * 0.32} height={size * 0.09} fill="#1E293B" opacity="0.6" />
          <polygon
            points={`${cx - size * 0.13},${y + size * 0.34} ${cx + size * 0.13},${y + size * 0.34} ${cx},${y + size * 0.12}`}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.1"
          />
        </g>
      );

    case 'balon':
      return (
        <g>
          <ellipse cx={cx} cy={cy - size * 0.08} rx={size * 0.32} ry={size * 0.37} fill={fill} stroke={stroke} strokeWidth="1.3" />
          <ellipse cx={cx - size * 0.11} cy={cy - size * 0.2} rx={size * 0.08} ry={size * 0.12} fill="#FFFFFF" opacity="0.55" />
          <path
            d={`M ${cx} ${cy + size * 0.3} Q ${cx - size * 0.08} ${cy + size * 0.4} ${cx + size * 0.04} ${y + size * 0.94}`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      );
  }
}

export function CustomObjectThumbnail({
  theme,
  customImageUrl,
  size = 24,
}: {
  theme: CustomThemeKey;
  customImageUrl?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="shrink-0"
      aria-hidden="true"
    >
      <CustomObjectSvg theme={theme} customImageUrl={customImageUrl} x={1} y={1} size={22} />
    </svg>
  );
}
