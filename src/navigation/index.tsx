import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Utensils, Heart, List, User } from 'lucide-react-native';
import { COLORS } from '../theme';

import LoginScreen from '../pages/LoginScreen';
import RegisterScreen from '../pages/RegisterScreen';
import HomeScreen from '../pages/HomeScreen';
import FeederScreen from '../pages/FeederScreen';
import HealthScreen from '../pages/HealthScreen';
import RecordsScreen from '../pages/RecordsScreen';
import ProfileScreen from '../pages/ProfileScreen';
import ConnectionScreen from '../pages/ConnectionScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'HomeTab') return <Home size={size} color={color} />;
          if (route.name === 'FeederTab') return <Utensils size={size} color={color} />;
          if (route.name === 'HealthTab') return <Heart size={size} color={color} />;
          if (route.name === 'RecordsTab') return <List size={size} color={color} />;
          if (route.name === 'ProfileTab') return <User size={size} color={color} />;
          return null;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#999',
        tabBarLabel: ({ color }) => {
          let label;
          if (route.name === 'HomeTab') label = 'Home';
          if (route.name === 'FeederTab') label = 'Feeder';
          if (route.name === 'HealthTab') label = 'Health';
          if (route.name === 'RecordsTab') label = 'Records';
          if (route.name === 'ProfileTab') label = 'Profile';
          return <Text style={{ color, fontSize: 10, marginBottom: 4 }}>{label}</Text>;
        },
        tabBarStyle: {
          height: 65,
          paddingBottom: 5,
          paddingTop: 8,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#eee',
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} />
      <Tab.Screen name="FeederTab" component={FeederScreen} />
      <Tab.Screen name="HealthTab" component={HealthScreen} />
      <Tab.Screen name="RecordsTab" component={RecordsScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Connection" component={ConnectionScreen} />
        <Stack.Screen name="Feeder" component={FeederScreen} />
        <Stack.Screen name="Health" component={HealthScreen} />
        <Stack.Screen name="Records" component={RecordsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
