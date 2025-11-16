import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import Inicio from './examen2/src/Screens/Inicio/Inicio';
import Screen1 from './examen2/src/Screens/Screen1/Screen1';
import Screen2 from './examen2/src/Screens/Screen2/Screen2';

const Stack = createStackNavigator();
const App = () => (
  <NavigationContainer>
    <Stack.Navigator options="false">
      <Stack.Screen name="Inicio" component={Inicio} />
      <Stack.Screen name="Screen1" component={Screen1} />
      <Stack.Screen name="Screen2" component={Screen2} />
    </Stack.Navigator>
  </NavigationContainer>
);
export default App;