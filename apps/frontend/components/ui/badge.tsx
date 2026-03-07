import React from 'react';
import { View, Text } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5',
  {
    variants: {
      variant: {
        default: 'bg-primary/10 border-transparent',
        secondary: 'bg-secondary/10 border-transparent',
        destructive: 'bg-red-500/10 border-transparent',
        outline: 'border border-card-border bg-transparent',
        success: 'bg-green-500/10 border-transparent',
      },
      size: {
        default: 'px-2.5 py-0.5',
        sm: 'px-2 py-0',
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface BadgeProps
  extends React.ComponentPropsWithoutRef<typeof View>,
    VariantProps<typeof badgeVariants> {
  label: string;
  labelClasses?: string;
}

function Badge({ className, variant, size, label, labelClasses, ...props }: BadgeProps) {
  return (
    <View className={cn(badgeVariants({ variant, size }), className)} {...props}>
      <Text className={cn('text-xs font-semibold', labelClasses)}>
        {label}
      </Text>
    </View>
  );
}

export { Badge, badgeVariants };
