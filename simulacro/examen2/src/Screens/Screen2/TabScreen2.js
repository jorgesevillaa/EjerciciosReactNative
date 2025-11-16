import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';

const TabScreen2 = () => {

  const [text, setText] = useState("");          // texto del input
  const [converted, setConverted] = useState([]); // resultado de conversiones

  const handlePress = () => {

    // 1) Convertir cada carácter
    let result = [];

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const utf16 = char.charCodeAt(0);   // UTF-16
      const hex = utf16.toString(16);     // a hexadecimal
      const reversed = hex.split("").reverse().join(""); // invertir

      result.push(reversed);
    }

    // Guardar el resultado
    setConverted(result);

    // 2) Borrar el TextInput
    setText("");
  };

  return (
    <View style={styles.layout}>
      
      <TextInput
        style={styles.input}
        placeholder="Introduce texto..."
        value={text}
        onChangeText={setText}
      />

      <Button title="Pulsa" onPress={handlePress} />

      {/* Mostrar el texto introducido debajo del botón */}
      {text !== "" && (
        <Text style={styles.showText}>{text}</Text>
      )}

      {/* Mostrar conversiones cuando existan */}
      {converted.length > 0 && (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.subtitle}>Conversiones:</Text>

          {converted.map((elem, index) => (
            <Text key={index} style={styles.resultItem}>
              {elem}
            </Text>
          ))}
        </View>
      )}

    </View>
  );
};

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    padding: 16,
    justifyContent: "flex-start"
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#ddd",
    padding: 10,
    marginBottom: 10
  },
  showText: {
    marginTop: 10,
    fontSize: 16
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold"
  },
  resultItem: {
    fontSize: 16,
    marginTop: 4
  }
});

export default TabScreen2;
