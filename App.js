import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './screens/HomeScreen';
import RecipeListScreen from './screens/RecipeListScreen';
import RecipeDetailScreen from './screens/RecipeDetailScreen';
import ShopScreen from './screens/ShopScreen';
import CoursesScreen from './screens/CoursesScreen';
import CoachingScreen from './screens/CoachingScreen';
import EventsScreen from './screens/EventsScreen';
import CalculatorScreen from './screens/CalculatorScreen';
import BlogScreen from './screens/BlogScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#FAFAFA',
            },
            headerTintColor: '#1A1A2E',
            headerTitleStyle: {
              fontWeight: '700',
              fontSize: 17,
              letterSpacing: 0.5,
            },
            headerShadowVisible: false,
            headerBackTitleVisible: false,
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RecipeList"
            component={RecipeListScreen}
            options={{ title: 'מתכונים' }}
          />
          <Stack.Screen
            name="RecipeDetail"
            component={RecipeDetailScreen}
            options={{ title: 'פרטי המתכון' }}
          />
          <Stack.Screen
            name="Shop"
            component={ShopScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Courses"
            component={CoursesScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Coaching"
            component={CoachingScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Events"
            component={EventsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Calculator"
            component={CalculatorScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Blog"
            component={BlogScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="About"
            component={AboutScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

