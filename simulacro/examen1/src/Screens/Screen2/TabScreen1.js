import { StyleSheet, TextInput, ScrollView, Button, Text, View } from 'react-native';
import { useState } from 'react';
import services from '../../services/services';
const TabScreen1 = () => {
  const [word, setWord] = useState();
  const [definitions, setDefinitions] = useState([]);
  const handleOnPress = async () => {
    try {
      const data = await services(`https://api.dictionaryapi.dev/api/v2/entries/en/` + word);
      let allDefs = [];

      for (let i = 0; i < data[0].meanings.length; i++) {
        const defs = data[0].meanings[i].definitions;

        for (let j = 0; j < defs.length; j++) {
          allDefs.push(defs[j].definition);
        }
      }

      setDefinitions(allDefs);
    } catch (error) {
      console.error('Error:', error);
    }
  }
  return (
    <View style={styles.layout}>
      <TextInput
        placeholder='Introduce la palabra...'
        style={{ width: '100%', height: '10%', backgroundColor: 'silver' }}
        onChangeText={setWord}
        value={word}
      />
      <Button
        onPress={handleOnPress}
        title='Search'
      />
      <ScrollView>
      {definitions.map((elem, ind) => {
        return (
          <Text key={ind}>{elem}</Text>
        )
      })}
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  layout: {
    flex: 1,
    justifyContent: 'center', padding: 8,
  },
});
export default TabScreen1;