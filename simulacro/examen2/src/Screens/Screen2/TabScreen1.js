import { StyleSheet, TextInput, ScrollView, Button, Text, View } from 'react-native';
import { useState } from 'react';
import services from '../../services/services';
const TabScreen1 = () => {
  const [numPeti, setNumPeti] = useState();
  const [peticiones, setPeticiones] = useState([]);

  const handleOnPress = async () => {
    const n = parseInt(numPeti);
    try {
      let arr = [];
      for (let i = 0; i < n; i++) {
        const data = await services(`https://catfact.ninja/fact`);
        arr.push(data.fact);
      }
      setPeticiones(arr);
    } catch (error) {
      console.error('Error:', error);
    }
  }
  return (
    <View style={styles.container}>
      <TextInput
        placeholder='Introduce el numero de peticiones a realizar...'
        onChangeText={setNumPeti}
        value={numPeti}
        style={{ width: '100%', alignItems: 'center', height: '15%', backgroundColor: '#F54927' }}
      />
      <Button
        title='Obtener datos'
        onPress={handleOnPress}
      />
      <ScrollView>

        {peticiones.map((elem, ind) => {
          return (
            <Text key={ind}>{ind + 1}: {elem}</Text>
          )
        })}
      </ScrollView>

    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 40
  }
});
export default TabScreen1;