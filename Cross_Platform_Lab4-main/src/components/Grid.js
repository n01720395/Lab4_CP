import React from 'react';
import { View, StyleSheet, FlatList, Dimensions } from 'react-native';
import WidgetStat from './widgets/WidgetStat';
import { getGridColumns } from '../utils/responsive';

const Grid = () => {
  const data = [
    { id: '1', title: 'Users', value: 256 },
    { id: '2', title: 'Sales', value: 430 },
    { id: '3', title: 'Revenue', value: '$12k' },
    { id: '4', title: 'Orders', value: 89 },
  ];

  const numColumns = getGridColumns(Dimensions.get('window').width);

  return (
    <FlatList
      data={data}
      numColumns={numColumns}
      key={numColumns}
      renderItem={({ item }) => <WidgetStat item={item} />}
      keyExtractor={item => item.id}
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: 10 },
});

export default Grid;
