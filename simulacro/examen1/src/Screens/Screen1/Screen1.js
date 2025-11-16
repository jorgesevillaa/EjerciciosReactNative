import { StyleSheet, Text, View, Button, ScrollView } from 'react-native';
import { useState } from 'react';
import services from '../../services/services';

const Screen1 = () => {
  const [episodios, setEpisodios] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [maxPaginas, setMaxPaginas] = useState(null);

  // Cargar episodios
  const cargarEpisodios = async (numPagina) => {
    try {
      const data = await services(`https://rickandmortyapi.com/api/episode?page=${numPagina}`);
      setEpisodios(data.results);
      setMaxPaginas(data.info.pages); // total de páginas
    } catch (error) {
      console.error('Error Episodios:', error);
    }
  };

  // Botón principal
  const handleOnPress = () => {
    cargarEpisodios(1);
    setPagina(1);
  };

  const siguiente = () => {
    if (pagina < maxPaginas) {
      const nueva = pagina + 1;
      setPagina(nueva);
      cargarEpisodios(nueva);
    }
  };

  const anterior = () => {
    if (pagina > 1) {
      const nueva = pagina - 1;
      setPagina(nueva);
      cargarEpisodios(nueva);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Rick and Morty" onPress={handleOnPress} />

      <ScrollView>
        {episodios.map((ep, index) => (
          <Text key={index}>{ep.episode} - {ep.name}</Text>
        ))}
      </ScrollView>

      <View style={{ flexDirection: "row", marginTop: 20 }}>
        <Button title="Anterior" onPress={anterior} disabled={pagina === 1} />
        <View style={{ width: 20 }} />
        <Button title="Siguiente" onPress={siguiente} disabled={pagina === maxPaginas} />
      </View>

      {episodios.length > 0 && (
        <Text>Página {pagina} de {maxPaginas}</Text>
      )}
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
