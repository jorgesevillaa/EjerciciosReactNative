import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import TabScreen1 from './TabScreen1';
import TabScreen2 from './TabScreen2';
const Tab = createBottomTabNavigator();

const Screen2 = () => (
    <Tab.Navigator>
      <Tab.Screen name="TabScreen1" component={TabScreen1} />
      <Tab.Screen name="TabScreen2" component={TabScreen2} />
    </Tab.Navigator>
);
export default Screen2;