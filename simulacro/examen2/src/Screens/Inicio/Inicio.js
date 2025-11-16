import { StyleSheet, Text, View, Pressable, Button } from 'react-native';
import Screen1 from "../Screen1/Screen1";
import Screen2 from "../Screen2/Screen2";

const Inicio = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inicio</Text>
      <Button
        onPress={() => props.navigation.navigate('Screen1')}
        title= "Go to users"
      />
      <Button
        onPress={() => props.navigation.navigate('Screen2')}
        title= "Go to herramientas"
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  },
});
export default Inicio;