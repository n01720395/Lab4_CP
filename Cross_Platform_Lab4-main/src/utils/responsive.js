import { Dimensions } from 'react-native';
import Orientation from 'react-native-orientation-locker';

export const listenForOrientationChange = () => {
  Orientation.addOrientationListener(() => {});
};
export const removeOrientationListener = () => {
  Orientation.removeOrientationListener();
};

export const getGridColumns = width => {
  if (width > 900) return 4;
  if (width > 600) return 3;
  return 2;
};
