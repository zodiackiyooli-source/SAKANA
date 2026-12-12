import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';

export function AmbientAtmosphere() {
  const { theme } = useApp();

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Subtle architectural top light */}
      <View
        style={[
          styles.topGlow,
          {
            backgroundColor: theme.accentGlow,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  topGlow: {
    position: 'absolute',
    top: -140,
    alignSelf: 'center',
    width: 380,
    height: 260,
    borderRadius: 190,
    opacity: 0.28,
  },
});
