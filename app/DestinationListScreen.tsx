import { ThemedView } from "@/components/ThemedView";
import Destination from "@/components/destination/Destination";
import MyButton from "@/components/ui/MyButton";
import { IDestination } from "@/interfaces/IDestination";
import DestinationModal from "@/modals/DestinationModal";
import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage"; //Tem que instalar no npm
import * as Location from "expo-location"; //Tem que instalar no npm
import { router } from "expo-router";

export default function TabsIndex() {

  const [destinations, setDestinations] = useState<IDestination[]>([]);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedDestination, setSelectedDestination] = useState<IDestination>();

  const [location, setLocation] =
    useState<Location.LocationObject | null>(null);

  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {

    async function getData() {

      try {

        const data = await AsyncStorage.getItem(
          "@LazerApp:destinations"
        );

        const destinationsData =
          data != null ? JSON.parse(data) : [];

        setDestinations(destinationsData);

      } catch (e) {
        console.log(e);
      }
    }

    getData();

  }, []);

  useEffect(() => {

    (async () => {

      let { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {

        setErrorMsg(
          "Permission to access location was denied"
        );

        return;
      }

      let currentLocation =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High
        });

      setLocation(currentLocation);

      console.log(currentLocation);

    })();

  }, []);

  const onAdd = (
    name: string,
    description: string,
    id?: number
  ) => {

    if (!id || id <= 0) {

      const newDestination: IDestination = {
        id: Math.random() * 1000,
        name,
        description,
      };

      const destinationsPlus: IDestination[] = [
        ...destinations,
        newDestination
      ];

      setDestinations(destinationsPlus);

      AsyncStorage.setItem(
        "@LazerApp:destinations",
        JSON.stringify(destinationsPlus)
      );

    } else {

      const updatedDestinations = destinations.map(
        destination => {

          if (destination.id === id) {

            return {
              ...destination,
              name,
              description,
            };
          }

          return destination;
        }
      );

      setDestinations(updatedDestinations);

      AsyncStorage.setItem(
        "@LazerApp:destinations",
        JSON.stringify(updatedDestinations)
      );
    }

    setModalVisible(false);
  };

  const onDelete = (id: number) => {

    const newDestinations = destinations.filter(
      destination => destination.id !== id
    );

    setDestinations(newDestinations);

    AsyncStorage.setItem(
      "@LazerApp:destinations",
      JSON.stringify(newDestinations)
    );

    setModalVisible(false);
  };

  const openModal = () => {

    setSelectedDestination(undefined);
    setModalVisible(true);
  };

  const openEditModal = (
    selectedDestination: IDestination
  ) => {

    setSelectedDestination(selectedDestination);
    setModalVisible(true);
  };

  const closeModal = () => {

    setModalVisible(false);
  };

  const navigateToDetails = (selectedDestination: IDestination) => {
    router.push({
  pathname: "/Screens/DestinationsDetails",
  params: {
    destinationId: selectedDestination.id
  }
})
  }

  return (

    <ThemedView style={styles.mainContainer}>

      <View style={styles.fixedTopSection}>

        <View style={styles.tealBar} />

        <View style={styles.headerContainer}>

          <MyButton
            title="+"
            onPress={openModal}
          />

          {location && (

            <View style={styles.locationContainer}>

              <Text style={styles.locationText}>
                Latitude:
                {" "}
                {location.coords.latitude}
              </Text>

              <Text style={styles.locationText}>
                Longitude:
                {" "}
                {location.coords.longitude}
              </Text>

            </View>

          )}

          {errorMsg && (

            <Text style={styles.errorText}>
              {errorMsg}
            </Text>

          )}

        </View>

      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.cardsContainer}>

          {destinations.map(destination => (

            <Destination
              key={destination.id}
              title={destination.name}
              subtitle={destination.description}
              onPress={() => navigateToDetails(destination)}
            />

          ))}

        </View>

      </ScrollView>

      <DestinationModal
        visible={modalVisible}
        onCancel={closeModal}
        onAdd={onAdd}
        onDelete={onDelete}
        destination={selectedDestination}
      />

    </ThemedView>
  );
}

const styles = StyleSheet.create({

  mainContainer: {
    flex: 1,
    backgroundColor: "gray",
  },

  headerContainer: {

    flexDirection: "column",

    justifyContent: "center",
    alignItems: "center",

    padding: 20,

    backgroundColor: "white",
    borderRadius: 10,
  },

  fixedTopSection: {
    zIndex: 10,
  },

  tealBar: {
    backgroundColor: "#1D3D47",
    height: 200,
  },

  scrollArea: {
    flex: 1,
  },

  scrollContent: {
    paddingVertical: 20,
  },

  cardsContainer: {
    paddingHorizontal: 10,
    gap: 15,
  },

  locationContainer: {
    marginTop: 15,
    alignItems: "center",
  },

  locationText: {
    fontSize: 16,
    color: "#000",
  },

  errorText: {
    marginTop: 10,
    color: "red",
    fontWeight: "bold",
  },

});