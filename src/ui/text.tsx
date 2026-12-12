import { forwardRef } from 'react';
import { Text, type HostInstance, type TextProps } from 'react-native';

import { type TypeVariant, type as typeStyles } from './tokens';

interface AppTextProps extends TextProps {
  variant?: TypeVariant;
}

/** Text with a tokenised type role. Pass style only for colour and layout overrides. */
export const AppText = forwardRef<HostInstance, AppTextProps>(function AppText(
  { variant = 'body', style, ...rest },
  ref,
) {
  return <Text ref={ref} {...rest} style={[typeStyles[variant], style]} />;
});
