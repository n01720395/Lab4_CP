import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../styles/theme';

const WidgetBase = ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 15,
    margin: 5,
    elevation: 3,
  },
});

export default WidgetBase;
