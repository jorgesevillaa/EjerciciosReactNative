import { StyleSheet, Text, View, Button, ScrollView } from 'react-native';
import { useState } from 'react';
import services from '../../services/services';

const Screen1 = () => {
  const [users,setUsers] = useState([]);
  const [usMostrar,setUsMostrar] = useState([]);
  const [numUs,setNumus] = useState(0);
  const [numMax,setNumMax] = useState(10);

  // Cargar episodios
  const handleOnPress = async () => {
    try {
      const data = await services(`https://jsonplaceholder.typicode.com/users`);
      setUsers(data);

      // 🔥 CORRECCIÓN IMPORTANTE
      setUsMostrar(data.slice(0, 4));  // ahora sí funciona

      setNumus(4);

    } catch (error) {
      console.error('Error:', error);
    }
  };

  const siguiente = () => {
    if(numUs < numMax){
      setUsMostrar(users.slice(numUs, numUs + 4));
      setNumus(numUs + 4);
    } else {
      setUsMostrar(users.slice(0, 4));
      setNumus(4);
    }
  };

  const anterior = () => {
    if(numUs > 4) {
      setUsMostrar(users.slice(numUs - 8, numUs - 4));
      setNumus(numUs - 4);
    } else {
      setUsMostrar(users.slice(0, 4));
      setNumus(4);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Cargar usuarios" onPress={handleOnPress} />
      
      {usMostrar.map((elem, ind) => (
        <View key={ind} style={{ marginBottom: 10 }}>
          <Text>Name: {elem.name}</Text>
          <Text>Email: {elem.email}</Text>
          <Text>City: {elem.address.city}</Text>
        </View>
      ))}

      <Button title="Siguiente grupo" onPress={siguiente} />
      <Button title="Anterior grupo" onPress={anterior} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 40
  },
});

export default Screen1;
