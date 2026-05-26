import { ThemedView } from "@/components/ThemedView";
import { IDestination } from "@/interfaces/IDestination";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function DestinationDetailsScreen(){
    const { destinationId } = useLocalSearchParams();
    const [ destinationForDetail, setDestinationForDestail ] = useState<IDestination>();
    const [ destinations, setDestinations ] = useState<IDestination[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);

    useEffect(() => {
    async function getData(){
        try{

            const data = await AsyncStorage.getItem("@LazerApp:destinations");

            const destinationsData: IDestination[] =
                data != null ? JSON.parse(data) : [];

            setDestinations(destinationsData)
            
            destinationsData.forEach((element) => {

                if(element.id.toString() == destinationId){
                    setDestinationForDestail(element);
                }

            });

        }catch(e){
            console.log(e);
        }
    }

    getData()
}, [])


    const onDelete = async () => {

    if(destinationForDetail){

        const newDestinations: IDestination[] = [];

        for (let index = 0; index < destinations.length; index++){

            const destination = destinations[index];

            if(destination.id != destinationForDetail.id ){
                newDestinations.push(destination)
            }
        }

        setDestinations(newDestinations);

        await AsyncStorage.setItem(
            "@LazerApp:destinations",
            JSON.stringify(newDestinations)
        )
    }

    router.back();
};

    return(
        <View>
            <ThemedView style={styles.headerContainer}>
                <TouchableOpacity onPress={() => onDelete()}>
                    <Text style={styles.headerButton}>X</Text>
                </TouchableOpacity>
            </ThemedView>


            <View style={styles.box}>
                <Text style={styles.title}>{destinationForDetail ? destinationForDetail.name: ''}</Text>
                <Text style={styles.subTitle}>{destinationForDetail ? destinationForDetail.description: ''}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: 'white',
    alignItems: 'center',
    padding: 20,
    margin: 20,
    borderRadius: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  subTitle: {
    fontSize: 10,
  },

  headerButton: {
    fontWeight: 'bold',
    fontSize: 20,
    paddingHorizontal: 20,
  },

  headerContainer: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
});