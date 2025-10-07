import React, { memo } from "react";
import {
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import * as Haptics from 'expo-haptics';

// Tipos
type Label = string;
type ButtonColor = 'dark' | 'light' | 'orange';

export interface FABProps
  extends Omit<PressableProps, "onPress" | "children" | "style"> {
  label: Label;
  onPress: (label: Label) => void;
  size?: number;
  extended?: boolean; 
  colorType?: ButtonColor; 
  hapticOnPress?: boolean;
  style?: ViewStyle;
}

const FAB = memo(function FAB({
  label,
  onPress,
  size = 75, 
  extended = false,
  colorType = "light",
  hapticOnPress = true, // Haptics activados por defecto
  style,
  ...rest
}: FABProps) {

  // Definición de colores basada en el diseño de iOS
  const colorMap = {
    dark: { bg: '#411475ff', text: 'white' }, 
    light: { bg: '#7bbe28ff', text: 'black' }, 
    orange: { bg: '#ff9500', text: 'white' }, 
  };
  
  const { bg, text } = colorMap[colorType];

  const handlePress = async (): Promise<void> => {
    if (hapticOnPress) {
      try {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch (error) {
        console.warn('Haptics no disponible:', error);
      }
    }
    
    onPress(label);
  };

  // Cálculo de la geometría (círculo o ancho doble para '0')
  const shape: ViewStyle = extended
    ? { 
        height: size, 
        borderRadius: size / 2, 
        
        width: size * 2 + 10, 
        alignItems: 'flex-start', 
        paddingLeft: size * 0.35, 
      }
    : { 
        width: size, 
        height: size, 
        borderRadius: size / 2 // Clave para el círculo
      };

  
  let fontSize = size * 0.45; 
  let fontWeight = "400" as const; 

  if (label.length > 1) { 
    fontSize = size * 0.35;
  } else if (colorType === 'light') { 
    fontWeight = '400' as const;
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.base, 
        shape, 
        { backgroundColor: bg }, 
        style,
        // Feedback visual
        pressed && { opacity: 0.7 } 
      ]}
      {...rest}
    >
      <Text
        style={[styles.label, { color: text, fontSize, fontWeight }]}
      >
        {label === '*' ? 'x' : label === '/' ? '÷' : label} 
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    margin: 5, 
  },
  label: {
  },
});

export default FAB;