import React from "react";
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';

const MENU_DATA = [
    {id: '1', name:'Piza Margarita', price:'12.000', descripcion:'Queso, Peperoni, Albaca'},
    {id: '1', name:'Perro', price:'9.000', descripcion:'Queso, Peperoni, Albaca'}
]

const HomeScreen = ({navigation}) => {
    return (
        <View>
            <FlatList
                data={MENU_DATA}
                keyExtractor={item => item.id}
                renderItem={(item) => {
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Details', {menu:item})}
                    >
                        <Text>{item.name}</Text>
                        <Text>{item.price}</Text>
                    </TouchableOpacity>
                }}
            />
        </View>
    )
}

export  default HomeScreen