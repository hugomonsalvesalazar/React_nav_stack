import React from "react";
import {View, Text, StyleSheet} from 'react-native';

const DetailsScreen = ({route}) => {
    const {menu} = route.params

    return (
        <View>
            <Text>{menu.name}</Text>
            <Text>{menu.price}</Text>
            <Text>{menu.description}</Text>
        </View>
    )
}

const style = StyleSheet.create({})

export default DetailsScreen