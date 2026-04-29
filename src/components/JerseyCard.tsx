import { Defs, LinearGradient, Path, Rect, Stop, Svg, Text as SvgText } from 'react-native-svg';
import { View } from 'react-native';

/**
 * One stylized football jersey rendered in SVG. The shape is intentionally
 * iconic rather than photo-real — body + sleeves + V-neck + a big number
 * across the chest. Multiple cards stacked at different rotations form the
 * marketplace hero in `HeroJerseys`.
 */

export interface JerseyCardProps {
  /** Width in pixels; height is computed at the natural 5:6 ratio. */
  size?: number;
  /** Body fill — pass any solid color. */
  bodyColor: string;
  /** Slight darker variant for the gradient bottom + accents. */
  accentColor: string;
  /** Number printed on the chest. */
  number: number;
  /** Stripes painted vertically on the body (e.g., 'red+black' pattern). */
  stripeColor?: string;
}

export function JerseyCard({
  size = 200,
  bodyColor,
  accentColor,
  number,
  stripeColor,
}: JerseyCardProps) {
  const w = size;
  const h = size * 1.2;

  return (
    <View
      style={{
        width: w,
        height: h,
        // Soft drop shadow to lift the card off the dark background. Tailwind
        // shadow utilities behave inconsistently across iOS/Android, so we
        // declare the shadow explicitly here.
        shadowColor: '#000',
        shadowOpacity: 0.55,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 14 },
        elevation: 12,
      }}
    >
      <Svg width={w} height={h} viewBox="0 0 200 240">
        <Defs>
          <LinearGradient id={`body-${number}`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={bodyColor} stopOpacity="1" />
            <Stop offset="1" stopColor={accentColor} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        {/* Jersey silhouette — sleeves out, V-neck dip, body to hem. */}
        <Path
          d="
            M60 55
            L90 28
            Q100 22 110 28
            L140 55
            L178 86
            L156 108
            L150 100
            L150 215
            Q150 222 143 222
            L57 222
            Q50 222 50 215
            L50 100
            L44 108
            L22 86
            Z"
          fill={`url(#body-${number})`}
          stroke={accentColor}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Optional vertical stripes (e.g., red & black for a Flamengo-style look). */}
        {stripeColor && (
          <>
            <Rect x="74" y="55" width="14" height="167" fill={stripeColor} opacity="0.9" />
            <Rect x="112" y="55" width="14" height="167" fill={stripeColor} opacity="0.9" />
          </>
        )}

        {/* V-neck collar accent. */}
        <Path
          d="M90 28 Q100 44 110 28"
          fill="none"
          stroke={accentColor}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Chest number. */}
        <SvgText
          x="100"
          y="170"
          fill="#FFFFFF"
          fontSize="86"
          fontWeight="900"
          textAnchor="middle"
          stroke={accentColor}
          strokeWidth="2"
        >
          {number}
        </SvgText>
      </Svg>
    </View>
  );
}
