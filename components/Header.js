{/* Erős István, II-N, 2026-12-02 */}

import { StyleSheet, Text, View } from 'react-native'


const Header = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Háromszög
      </Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'lightgreen',
        height: 40,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 40,
    },
    text: {
        fontSize: 26,
    },
})