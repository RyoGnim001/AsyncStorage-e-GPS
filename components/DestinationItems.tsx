import { ThemedView } from "@/components/ThemedView";
import Destination from "@/components/destination/Destination";
import MyButton from "@/components/ui/MyButton";
import { IDestination } from "@/interfaces/IDestination";
import DestinationModal from "@/modals/DestinationModal";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

export default function TabsIndex() {

  const [destinations, setDestinations] = useState<IDestination[]>([]);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedDestination, setSelectedDestination] = useState<IDestination>();

  const onAdd = (name: string, description: string, id?: number) => {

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

    } else {

      const updatedDestinations = destinations.map(destination => {

        if (destination.id === id) {
          return {
            ...destination,
            name,
            description,
          };
        }

        return destination;
      });

      setDestinations(updatedDestinations);
    }

    setModalVisible(false);
  };

  const onDelete = (id: number) => {

    const newDestinations = destinations.filter(
      destination => destination.id !== id
    );

    setDestinations(newDestinations);
    setModalVisible(false);
  };

  const openModal = () => {
    setSelectedDestination(undefined);
    setModalVisible(true);
  };

  const openEditModal = (selectedDestination: IDestination) => {
    setSelectedDestination(selectedDestination);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <ThemedView style={styles.mainContainer}>

      <View style={styles.fixedTopSection}>

        <View style={styles.tealBar} />

        <View style={styles.headerContainer}>

          <MyButton
            title="+"
            onPress={openModal}
          />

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
              onPress={() => openEditModal(destination)}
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
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    padding: 20,

    backgroundColor: "white",
    borderRadius: 10,
  },

  fixedTopSection: {
    zIndex: 10,
  },

  whiteBar: {
    backgroundColor: "white",
    height: 60,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },

  tealBar: {
    backgroundColor: "#1D3D47",
    height: 200,
  },

  buttonRow: {
    backgroundColor: "black",
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },

  plusButton: {
    width: "100%",
    alignItems: "center",
  },

  plusText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#000",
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
});