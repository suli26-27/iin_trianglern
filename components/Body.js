import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import CoolButton from './CoolButton'

const Body = () => {
    const [base, setBase] = React.useState('')
    const [height, setHeight] = React.useState('')
    const [area, setArea] = React.useState('')

    function startCalculation() {
        console.log('működik...')
    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Háromszög területe</Text>
            <Text style={styles.text}>Alap</Text>
            <TextInput
                style={styles.input}
                onChangeText={text => setBase(text)}
            />
            <Text style={styles.text}>Magasság</Text>
            <TextInput
                style={styles.input}
                onChangeText={text => setHeight(text)}
            />

            <CoolButton 
                title="Számít"
                onPress={startCalculation}
            />

        </View>
    )
}

export default Body

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'green',
        width: '100%',
    },
    text: {
        fontSize: 26,
    },
    input: {
        backgroundColor: 'white',
        margin: 5,
        fontSize: 26,
    },
})