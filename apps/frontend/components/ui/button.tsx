import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils'; // I'll check if this exists, if not I'll create it.

const buttonVariants = cva(
  'flex-row items-center justify-center rounded-xl px-4 py-3',
  {
    variants: {
      variant: {
        primary: 'bg-accent text-white',
        secondary: 'bg-card-bg border border-card-border',
        outline: 'border border-accent bg-transparent',
        ghost: 'bg-transparent',
        danger: 'bg-red-500',
      },
      size: {
        default: 'h-12',
        sm: 'h-9 rounded-lg px-3',
        lg: 'h-14 rounded-2xl px-8',
        icon: 'h-12 w-12 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

interface ButtonProps
  extends React.ComponentPropsWithoutRef<typeof TouchableOpacity>,
    VariantProps<typeof buttonVariants> {
  label?: string;
  loading?: boolean;
  labelClasses?: string;
}

function Button({
  className,
  variant,
  size,
  label,
  loading,
  labelClasses,
  children,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? 'white' : '#15803d'} />
      ) : (
        <>
          {children}
          {label && (
            <Text
              className={cn(
                'font-bold text-base',
                variant === 'primary' ? 'text-white' : 'text-foreground',
                labelClasses
              )}
            >
              {label}
            </Text>
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

export { Button, buttonVariants };
