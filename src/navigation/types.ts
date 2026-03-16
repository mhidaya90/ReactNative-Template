import { StackNavigationProp } from '@react-navigation/stack';

export interface RootStackParamList  {
  [key: string]: object | undefined;
  Home: undefined;
}

export type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;