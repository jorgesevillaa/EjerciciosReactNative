import { StyleSheet, Text, View, Pressable } from 'react-native';
const Screen1 = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla 1</Text>
      <Pressable style={{backgroundColor: "black"}} onPress={() => props.navigation.navigate('Screen 2')}>
        <Text style={styles.text}>Ir a Pantalla 2</Text>
      </Pressable>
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
  text: {
    height: 40,
    width: 100,
    borderRadius: 8,
    padding: 6,
    color: 'white',
  }
});
export default Screen1;