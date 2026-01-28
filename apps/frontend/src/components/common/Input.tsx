import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  secureTextEntry,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View className={`mb-4 ${containerStyle || ''}`}>
      {label && (
        <Text className="text-sm font-semibold text-foreground mb-1">
          {label}
        </Text>
      )}
      <View
        className={`flex-row items-center bg-card-bg rounded-md border px-4 
          ${isFocused ? 'border-accent' : 'border-card-border'} 
          ${error ? 'border-error' : ''}`}
      >
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color="var(--color-muted-foreground)"
            className="mr-2"
          />
        )}
        <TextInput
          className="flex-1 text-base text-foreground py-4"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          placeholderTextColor="var(--color-muted-foreground)"
          {...props}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={togglePasswordVisibility} className="ml-2 p-1">
            <Ionicons
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={20}
              color="var(--color-muted-foreground)"
            />
          </TouchableOpacity>
        )}
        {rightIcon && !secureTextEntry && (
          <TouchableOpacity onPress={onRightIconPress} className="ml-2 p-1">
            <Ionicons name={rightIcon} size={20} color="var(--color-muted-foreground)" />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text className="text-xs text-error mt-1">{error}</Text>}
    </View>
  );
};
