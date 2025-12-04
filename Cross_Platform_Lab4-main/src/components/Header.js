import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/theme';

const Header = ({ title }) => {
  return (
    <View style={styles.container}>
      <Icon name="menu" size={24} color="#fff" />
      <Text style={styles.title}>{title}</Text>
      <Icon name="notifications" size={24} color="#fff" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 55,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default Header;
