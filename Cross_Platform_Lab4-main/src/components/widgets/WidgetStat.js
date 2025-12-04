import React from 'react';
import { Text, StyleSheet } from 'react-native';
import WidgetBase from './WidgetBase';
import { colors } from '../../styles/theme';

const WidgetStat = ({ item }) => {
  return (
    <WidgetBase>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.value}>{item.value}</Text>
    </WidgetBase>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 5,
  },
});

export default WidgetStat;
