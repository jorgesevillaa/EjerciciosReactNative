import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import DrawerScreen1 from './DrawerScreen1';
import DrawerScreen2 from './DrawerScreen2';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
      <Drawer.Navigator useLegacyImplementation={false} initialRouteName="DrawerScreen1">
        <Drawer.Screen name="DrawerScreen1" component={DrawerScreen1} />
        <Drawer.Screen name="DrawerScreen2" component={DrawerScreen2} />
      </Drawer.Navigator>
  );
}