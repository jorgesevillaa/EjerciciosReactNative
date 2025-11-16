import { View, Pressable, ScrollView, Text, TextInput, StyleSheet, Image } from 'react-native';
import { useState } from 'react';
import services from '../../services/services';

export default function DrawerScreen2() {
  const [namePokemon, setNamePokemon] = useState('');
  const [pokemon, setPokemon] = useState({});
  const [image, setImage] = useState(1);

  const handleOnPress = async () => {
    try {
      const data = await services('https://pokeapi.co/api/v2/pokemon/' + namePokemon.toLowerCase());
      setPokemon(data);
    } catch (error) {
      console.error('Error Pokémon:', error);
    }
  };

  const imageView = (num) => {
    if (num === 1) {
      setImage(image < 4 ? image + 1 : 1);
    } else {
      setImage(image > 1 ? image - 1 : 4);
    }
  };

  const selectImage = () => {
    //tenia problemas con el if normal y decido hacer un switch
    if (!pokemon.sprites) return null;
    switch (image) {
      case 1: return pokemon.sprites.front_default;
      case 2: return pokemon.sprites.back_default;
      case 3: return pokemon.sprites.front_shiny;
      case 4: return pokemon.sprites.back_shiny;
      default: return null;
    }
  };

  return (
    <>
      <View style={styles.form}>
        <TextInput
          style={{ height: 40}}
          placeholder="Inserta nombre del Pokemon"
          value={namePokemon}
          onChangeText={setNamePokemon}
        />
        <Pressable style={styles.button} onPress={handleOnPress}>
          <Text style={styles.buttonText}>Buscar Pokémon</Text>
        </Pressable>

        <View style={{ width: '33%'}}>
          {selectImage() && (
            <Image
              style={{ width: 200, height: 200 }}
              source={{ uri: selectImage() }}
            />
          )}
        </View>
      </View>

      <View style={styles.container}>
        <ScrollView>
          <View style={styles.carousel}>
            <Pressable style={styles.button} onPress={() => imageView(2)}>
              <Text style={styles.buttonText}>Anterior</Text>
            </Pressable>

            <Pressable style={styles.button} onPress={() => imageView(1)}>
              <Text style={styles.buttonText}>Siguiente</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 35,
    position: 'relative',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: 'black',
    width: '40%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 40,
  },
  buttonText: {
    color: 'white',
    fontWeight: '400',
    fontSize: 12,
  },
  carousel: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
});