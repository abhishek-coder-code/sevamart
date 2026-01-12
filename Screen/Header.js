import { View, Text, StyleSheet } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";


const Header = () => {
  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.logo}>
          <Text style={styles.seva}>Seva</Text>
          <Text style={styles.mart}>mart</Text>
        </Text>

        <View style={styles.right}>
          <View style={styles.setlocation}>
            <Entypo name="location-pin" size={16} color="green" />
            <Text style={styles.location}>Set Location</Text>
          </View>
          <View>
            <Ionicons name="reorder-three" size={28} color="black" />
          </View>
        </View>
      </View>
        <View style={styles.bottomShadow}></View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
  padding: 5,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#fff",
},
bottomShadow: {
  // height: 1.5,              
  // backgroundColor: "#000",
  // opacity: 0.08,             
  // width: "100%",
  borderBottomColor:"#000",
  borderBottomWidth:0.5,
  elevation:3,
  opacity:0.3
},

  logo: {
    padding: 10,
    fontSize: 20,
    fontWeight: "bold",
  },
  seva: {
    color: "rgba(96, 107, 118, 1)",
  },
  mart: {
    color: "red",
  },
  right:{
    flexDirection:"row",
    gap:10,
    marginRight:5
  },
  setlocation: {
    borderColor: "green",
    borderWidth: 0.5,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent:"center",
    padding: 5,
  },
  location: {
    color: "green",
    fontSize: 10,
    fontWeight: 600,
  },
});
