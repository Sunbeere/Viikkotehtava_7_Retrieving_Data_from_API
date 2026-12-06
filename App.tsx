import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { fetchLipasData } from './lipasApi';
import { useEffect, useState } from 'react';
import MapView, { Marker } from 'react-native-maps';

export default function App() {
const [places, setPlaces] = useState<any[]>([]);

useEffect(() => {
  fetchLipasData()
    .then((data) => {
      console.log("Lipas data:", data);
      setPlaces(data);
      console.log("Ekan notskipaikan sijainti: ", JSON.stringify(data[0]?.geometries, null, 2));

    })
    .catch((error) => console.error("VIRHE:", error));
    }, []);


return (
    <View style={styles.container}>
      <Text style={styles.title}>Nuotiopaikat</Text>

<MapView
  style={{ width: '100%', height: 400 }}
  initialRegion={{
    latitude: 60.547937,
    longitude: 22.130578,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  }}
>
  {places.map((item) => {
  const coordinates = 
  (item as any).geometries?.features?.[0]?.geometry?.coordinates;

    if (!coordinates) return null;

  return (
    <Marker
    key={item.id}
    coordinate={{
      longitude: coordinates[0],
      latitude: coordinates[1],
    }}
    title={item.name?.fi ?? "nuotiopaikka"}
    />
  );
})}
</MapView>

<Text style={styles.title}>Nuotiopaikkoja löytyi: {places.length}</Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
