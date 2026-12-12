import { forwardRef, type ReactNode } from 'react';
import {
  Pressable,
  type HostInstance,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { durations } from '../motion/springs';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PressableScaleProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}

export const PressableScale = forwardRef<HostInstance, PressableScaleProps>(
  function PressableScale(
    { style, onPressIn, onPressOut, children, ...rest },
    ref,
  ) {
    const scale = useSharedValue(1);
    const reduced = useReducedMotion();

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    return (
      <AnimatedPressable
        ref={ref}
        {...rest}
        style={[style, animatedStyle]}
        onPressIn={(event) => {
          if (!reduced) {
            scale.value = withTiming(0.97, { duration: durations.press });
          }
          onPressIn?.(event);
        }}
        onPressOut={(event) => {
          if (!reduced) {
            scale.value = withTiming(1, { duration: durations.press });
          }
          onPressOut?.(event);
        }}
      >
        {children}
      </AnimatedPressable>
    );
  },
);
