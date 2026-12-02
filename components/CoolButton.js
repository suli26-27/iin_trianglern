import { 
    StyleSheet, 
    Text, 
    TouchableHighlight
} from "react-native"

const CoolButton = (props) => {
    return (
        <TouchableHighlight
            style={styles.button}
            onPress={props.onPress}
        >
            <Text style={styles.buttonText}>
                {props.title}
            </Text>
        </TouchableHighlight>
    )
}

export default CoolButton

const styles = StyleSheet.create({
    button: {
        backgroundColor: 'lightblue',
        borderRadius: 3,
        margin: 5,
        alignItems: 'center',
    },
    buttonText: {
        paddingLeft: 10,
        paddingRight: 10,
        fontSize: 26,
        color: 'black'
    },
})