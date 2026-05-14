import { IDestination } from "@/interfaces/IDestination";
import React, { useEffect, useState } from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export type DestinationModalProps = {
  visible: boolean;
  onAdd: (title: string, subTitle: string, id: number) => void;
  onCancel: () => void;
  onDelete: (id: number) => void;
  destination?: IDestination;
};

export default function DestinationModal({
  visible,
  onAdd,
  onCancel,
  onDelete,
  destination
}: DestinationModalProps) {

  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [id, setId] = useState<number>(0);

  useEffect(() => {
    if(destination){
      setTitle(destination.name);
      setSubTitle(destination.description);
      setId(destination.id);
    }
    else{
      setTitle('');
      setSubTitle('');
      setId(0);
    }
  }, [destination]);

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={() => {}}
    >
      <View style={styles.container}>
        <View style={styles.boxContainer}>
          <TextInput
            style={styles.boxInput}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            autoFocus
          />

          <TextInput
            style={styles.boxInput}
            placeholder="Subtitle"
            value={subTitle}
            onChangeText={setSubTitle}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.buttonAdd}
              onPress={() => onAdd(title,subTitle,id)}
            >
              <Text style={styles.buttonText}>Add</Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.buttonCancel}
              onPress={() => onCancel()}
            >
              <Text style={styles.buttonText}>Cancel</Text>

            </TouchableOpacity>

             <TouchableOpacity
              style={styles.buttonDelete}
              onPress={() => onDelete(id)}
              disabled={id <= 0} 
            >
              <Text style={styles.buttonText}>Deletar</Text>

            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    flex: 1,
  },

  boxContainer: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    margin: 20,
    padding: 20,
  },

  boxInput: {
    height: 45,
    borderRadius: 5,
    backgroundColor: "#DDD",
    marginVertical: 5,
    paddingHorizontal: 10,
  },

  buttonContainer: {
    flexDirection: "row",
    marginTop: 15,
  },

  buttonAdd: {
    backgroundColor: "green",
    borderRadius: 5,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 5,
    padding: 15,
  },

  buttonCancel: {
    backgroundColor: "orange",
    borderRadius: 5,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
    padding: 15,
  },
  buttonDelete: {
    backgroundColor: "red",
    borderRadius: 5,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
    padding: 15,
  },
  buttonText: {
    fontWeight: "bold",
    color: "#FFF",
  },
});