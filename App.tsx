import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { fetchLipasData } from './lipasApi';
import { useEffect } from 'react';

export default function App() {

useEffect(() => {
  fetchLipasData()
    .then((data) => console.log("Lipas data:", data))
    .catch((error) => console.error("VIRHE:", error));
    }, []);

  return (
    <View style={styles.container}>
      <Text>Nuotiopaikat suomessa</Text>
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
  },
});
