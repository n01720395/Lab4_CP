import React, { useState } from 'react';
import { ScrollView, RefreshControl, View } from 'react-native';
import Header from '../components/Header';
import Grid from '../components/Grid';
import { listenForOrientationChange, removeOrientationListener } from '../utils/responsive';

const Dashboard = () => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  React.useEffect(() => {
    listenForOrientationChange();
    return () => removeOrientationListener();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Header title="Responsive Dashboard" />
      <ScrollView
        contentContainerStyle={{ padding: 10 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Grid />
      </ScrollView>
    </View>
  );
};

export default Dashboard;
