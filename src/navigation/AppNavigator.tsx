import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../views/screens/HomeScreen';
import { Header } from "@react-navigation/stack";

interface RootStackParamList {
    [key: string]: object | undefined;
    Home: undefined;
    MovieDetail:{ movieId: number };
}

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () =>{
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen 
                    name="Home" 
                    component={HomeScreen}
                    options={{headerShown: false}}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;