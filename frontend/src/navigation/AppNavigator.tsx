import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CardsListScreen from '../screens/Cards/CardsListScreen';
import CardDetailScreen from '../screens/Cards/CardDetailScreen';
import AddCardScreen from '../screens/Cards/AddCardScreen';
import SearchScreen from '../screens/Search/SearchScreen';
import FoldersListScreen from '../screens/Folders/FoldersListScreen';
import CreateFolderScreen from '../screens/Folders/CreateFolderScreen';
import { Text } from 'react-native';

type CardsStackParamList = {
  CardsList: { folderId?: string } | undefined;
  CardDetail: { cardId: string };
};

type FoldersStackParamList = {
  FoldersList: undefined;
  CreateFolder: undefined;
};

const CardsStackNavigator = createStackNavigator<CardsStackParamList>();
const FoldersStackNavigator = createStackNavigator<FoldersStackParamList>();
const Tab = createBottomTabNavigator();

const CardsStack = () => (
  <CardsStackNavigator.Navigator>
    <CardsStackNavigator.Screen 
      name="CardsList" 
      component={CardsListScreen}
      options={{ title: 'My Cards' }}
    />
    <CardsStackNavigator.Screen 
      name="CardDetail" 
      component={CardDetailScreen}
      options={{ title: 'Card Details' }}
    />
  </CardsStackNavigator.Navigator>
);

const FoldersStack = () => (
  <FoldersStackNavigator.Navigator>
    <FoldersStackNavigator.Screen 
      name="FoldersList" 
      component={FoldersListScreen}
      options={{ title: 'Folders' }}
    />
    <FoldersStackNavigator.Screen 
      name="CreateFolder" 
      component={CreateFolderScreen}
      options={{ title: 'Create Folder' }}
    />
  </FoldersStackNavigator.Navigator>
);

const MainTabs = () => (
  <Tab.Navigator>
    <Tab.Screen 
      name="Home" 
      component={CardsStack}
      options={{ 
        headerShown: false,
        tabBarLabel: 'Cards',
        tabBarIcon: () => <Text>📇</Text>
      }}
    />
    <Tab.Screen 
      name="AddCard" 
      component={AddCardScreen}
      options={{ 
        title: 'Add Card',
        tabBarLabel: 'Add',
        tabBarIcon: () => <Text>➕</Text>
      }}
    />
    <Tab.Screen 
      name="Folders" 
      component={FoldersStack}
      options={{ 
        headerShown: false,
        tabBarLabel: 'Folders',
        tabBarIcon: () => <Text>📁</Text>
      }}
    />
    <Tab.Screen 
      name="Search" 
      component={SearchScreen}
      options={{ 
        title: 'Search',
        tabBarLabel: 'Search',
        tabBarIcon: () => <Text>🔍</Text>
      }}
    />
  </Tab.Navigator>
);

// Prototype mode: Skip authentication, go directly to main app
export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
};

