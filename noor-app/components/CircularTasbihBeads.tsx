import React, { useMemo } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useApp } from '../context/AppContext';

const { width } = Dimensions.get('window');
const TOTAL_BEADS = 33;
const RADIUS = width * 0.38;

interface CircularTasbihBeadsProps {
  currentCount: number;
  target: number;
}

export const CircularTasbihBeads: React.FC<CircularTasbihBeadsProps> = ({ currentCount, target }) => {
  const { theme } = useApp();

  const beadElements = useMemo(() => {
    const totalBeads = Math.min(Math.max(target || 33, 1), 33);
    const beads = [];
    const step = (2 * Math.PI) / totalBeads;

    // Relative active progress within cycle
    const activeIndex = (currentCount - 1) % totalBeads;

    for (let i = 0; i < totalBeads; i++) {
      const angle = i * step - Math.PI / 2;
      const x = RADIUS * Math.cos(angle);
      const y = RADIUS * Math.sin(angle);

      const isCurrentBead = currentCount > 0 && i === activeIndex;
      const isPastBead = currentCount > 0 && (i <= activeIndex || (currentCount >= totalBeads && i > activeIndex));

      const size = isCurrentBead ? 16 : 10;

      beads.push(
        <View
          key={i}
          style={[
            styles.bead,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              transform: [{ translateX: x }, { translateY: y }],
              backgroundColor: isCurrentBead
                ? theme.gold
                : isPastBead
                ? theme.beadActiveColor
                : theme.beadColor,
              borderColor: isCurrentBead ? theme.gold : theme.beadBorder,
              shadowColor: isCurrentBead ? theme.gold : theme.beadGlow,
              shadowOpacity: isCurrentBead ? 0.9 : 0.4,
              shadowRadius: isCurrentBead ? 8 : 4,
              elevation: isCurrentBead ? 8 : 2,
            },
          ]}
        />
      );
    }
    return beads;
  }, [currentCount, theme]);

  return <View style={styles.container}>{beadElements}</View>;
};

const styles = StyleSheet.create({
  container: {
    width: RADIUS * 2 + 40,
    height: RADIUS * 2 + 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  bead: {
    position: 'absolute',
    borderWidth: 1,
  },
});
