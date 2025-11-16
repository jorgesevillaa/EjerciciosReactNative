import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import Screen1 from './exam/src/screens/Screen1/Screen1';
import Screen2 from './exam/src/screens/Screen2/Screen2';


const Stack = createStackNavigator();

const App = () => (
  <NavigationContainer>
    <Stack.Navigator options="false">
      <Stack.Screen name="Screen 1" component={Screen1} />
      <Stack.Screen name="Screen 2" component={Screen2} />
    </Stack.Navigator>
  </NavigationContainer>
);
export default App;