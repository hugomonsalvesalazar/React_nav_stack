import React from 'react';
import { } from 'react-native';
import {  } from 'react-native';
import {  } from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

// Importar los componentes

import HomeScreen from './src/Screen/HomeScreen'
import Details  from './src/Screen/DetailsScreen'

const Stack = createStackNavigator();

function App() {
  
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen
          name = 'Home'
          component={HomeScreen}
          options={{title: 'Nuestro restaurante'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/*function Counter() {
  const [count, setCount] = useState(0)
  return (
    <View>
      <Text> 'Has hecho clic {count} veces</Text>
      <Button
        title = 'Haz clic aqui' 
        onPress = {() => setCount(count + 1)}
      />
    </View>
  )
    
  
}*/





export default App;
