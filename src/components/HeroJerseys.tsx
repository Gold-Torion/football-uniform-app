import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { JerseyCard } from './JerseyCard';

/**
 * Three jersey cards fanning out from the centre. The order is back-to-front
 * (left, right, then centre on top) so the centre card "pops" above its
 * neighbours. Each card slides in with its own delay; the centre card adds
 * a gentle perpetual hover so the screen never feels frozen.
 */
export function HeroJerseys() {
  // Per-card entrance state.
  const leftX = useSharedValue(40);
  const leftOpacity = useSharedValue(0);

  const rightX = useSharedValue(-40);
  const rightOpacity = useSharedValue(0);

  const centerY = useSharedValue(20);
  const centerOpacity = useSharedValue(0);
  const hover = useSharedValue(0);

  useEffect(() => {
    // Sides slide inward, centre rises last and starts hovering.
    leftX.value = withDelay(80, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
    leftOpacity.value = withDelay(80, withTiming(1, { duration: 500 }));

    rightX.value = withDelay(160, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
    rightOpacity.value = withDelay(160, withTiming(1, { duration: 500 }));

    centerY.value = withDelay(260, withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) }));
    centerOpacity.value = withDelay(260, withTiming(1, { duration: 600 }));

    hover.value = withDelay(
      900,
      withRepeat(
        withSequence(
          withTiming(-6, { duration: 1800, easing: Easing.inOut(Easing.quad) }),
          withTiming(0, { duration: 1800, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
        false,
      ),
    );
  }, [leftX, leftOpacity, rightX, rightOpacity, centerY, centerOpacity, hover]);

  // Side cards keep a fixed rotation. Centre card stays vertical and hovers.
  const leftStyle = useAnimatedStyle(() => ({
    opacity: leftOpacity.value,
    transform: [{ translateX: leftX.value }, { rotate: '-12deg' }],
  }));
  const rightStyle = useAnimatedStyle(() => ({
    opacity: rightOpacity.value,
    transform: [{ translateX: rightX.value }, { rotate: '12deg' }],
  }));
  const centerStyle = useAnimatedStyle(() => ({
    opacity: centerOpacity.value,
    transform: [{ translateY: centerY.value + hover.value }],
  }));

  return (
    <View className="items-center justify-center" style={{ height: 260 }}>
      {/* Soft green glow behind the centre jersey — pure visual polish. */}
      <View
        pointerEvents="none"
        className="absolute"
        style={{
          width: 220,
          height: 220,
          borderRadius: 110,
          backgroundColor: '#22C55E',
          opacity: 0.12,
          transform: [{ translateY: 16 }],
        }}
      />

      {/* Left card. */}
      <Animated.View style={[{ position: 'absolute', left: '50%', marginLeft: -160 }, leftStyle]}>
        <JerseyCard size={150} bodyColor="#1E293B" accentColor="#0F172A" number={10} stripeColor="#DC2626" />
      </Animated.View>

      {/* Right card. */}
      <Animated.View style={[{ position: 'absolute', left: '50%', marginLeft: 10 }, rightStyle]}>
        <JerseyCard size={150} bodyColor="#15803D" accentColor="#14532D" number={9} />
      </Animated.View>

      {/* Centre card — Brazilian seleção yellow with World Cup 2026 number. */}
      <Animated.View style={centerStyle}>
        <JerseyCard size={180} bodyColor="#FACC15" accentColor="#16A34A" number={26} />
      </Animated.View>
    </View>
  );
}
