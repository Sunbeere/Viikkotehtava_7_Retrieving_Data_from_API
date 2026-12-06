import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { fetchLipasData } from './lipasApi';
import { useEffect, useState } from 'react';

export default function App() {
const [places, setPlaces] = useState<any[]>([]);

useEffect(() => {
  fetchLipasData()
    .then((data) => {
      console.log("Lipas data:", data);
      setPlaces(data);
    })
    .catch((error) => console.error("VIRHE:", error));
    }, []);

  return (
    <View style={styles.container}>
      <Text>Nuotiopaikat suomessa</Text>
      <Text> Nuotiopaikkoja löytyi: {places.length}</Text>

      <FlatList
        data={places}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.place}>
          
          <Text style={styles.placeName}>
            {item.name?.fi ?? "Nimetön nuotiopaikka"}
          </Text>

          <Text>
            {item.description?.fi ?? "Ei kuvausta"}
          </Text>
</View>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 40,

  },

  place: {
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    width: '90%',
  },
  
  placeName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
