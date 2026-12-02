import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CoolButton from './components/CoolButton';
import Header from './components/Header';

export default function App() {
  function startCalculation() {
    console.log('működik...')
  }
  return (
    <View style={styles.container}>
      <Header />

      <CoolButton 
        title="Mehet"
        onPress={startCalculation}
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
  },
});
