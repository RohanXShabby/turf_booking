import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: string | number | ViewStyle;
  textStyle?: string | number | TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
}) => {
  const getButtonClass = (): string => {
    let base = 'items-center justify-center flex-row rounded-md ';

    // Size classes
    if (size === 'small') base += 'py-2 px-4 ';
    else if (size === 'large') base += 'py-4 px-8 ';
    else base += 'py-3 px-6 ';

    // Variant classes
    if (variant === 'primary') base += 'bg-accent ';
    else if (variant === 'secondary') base += 'bg-info ';
    else if (variant === 'outline') base += 'bg-transparent border border-accent ';
    else if (variant === 'text') base += 'bg-transparent ';

    if (disabled || loading) base += 'opacity-60 ';

    return base + (style || '');
  };

  const getTextClass = (): string => {
    let base = 'font-semibold ';

    // Size classes
    if (size === 'small') base += 'text-sm ';
    else if (size === 'large') base += 'text-lg ';
    else base += 'text-base ';

    // Variant classes
    if (variant === 'primary' || variant === 'secondary') base += 'text-background ';
    else base += 'text-accent ';

    return base + (textStyle || '');
  };

  return (
    <TouchableOpacity
      className={getButtonClass()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' || variant === 'secondary' ? 'var(--color-background)' : 'var(--color-accent)'} />
      ) : (
        <>
          {icon}
          <Text className={`${getTextClass()} ${icon ? 'ml-2' : ''}`}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};
