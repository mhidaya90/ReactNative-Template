import React from "react";
import { View, StyleSheet} from 'react-native';
import { HomeScreenNavigationProp } from "../../navigation/types";

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

// HomeScreen Component
const HomeScreen: React.FC<HomeScreenProps> = () => {

  return (
    <View style={styles.container}>
      
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red'
  }
});

export default HomeScreen;