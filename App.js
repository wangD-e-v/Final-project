import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Login from './screens/Login';
import Register from './screens/Register';
import Profile from './screens/Profile';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  // Load session from AsyncStorage
  useEffect(() => {
    const loadSession = async () => {
      const session = await AsyncStorage.getItem('sessionUser');
      if (session) setUser(JSON.parse(session));
    };
    loadSession();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <>
            <Stack.Screen name="Login">
              {props => <Login {...props} setUser={setUser} />}
            </Stack.Screen>
            <Stack.Screen name="Register" component={Register} />
          </>
        ) : (
          <Stack.Screen name="Profile">
            {props => <Profile {...props} user={user} setUser={setUser} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
