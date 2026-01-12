import { View, Text, TextInput, Button, Pressable } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const onlineForm = () => {

  const navigation = useNavigation();


  return (
    <SafeAreaView
      style={{
        backgroundColor: "white",
        paddingHorizontal: 20,
        height: "100%",
      }}
    >
      <View style={{ marginTop: 50 }}>
        <Text
          style={{
            fontSize: 18,
            color: "teal",
            fontWeight: 300,
            textDecorationLine: "underline",
          }}
        >
          Your Details form
        </Text>
        <View
          style={{
            backgroundColor: "white",
            // padding: 10,
            // shadowColor: "#000",
            // shadowOffset: { width: 0, height: 3 },
            // shadowOpacity: 0.15,
            // shadowRadius: 10,
            // elevation: 2,
            marginTop: 20,
          }}
        >
          {/* name */}
          <View style={{ marginTop: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "900",
                marginBottom: 4,
                color: "gray",
              }}
            >
              Full name
            </Text>

            <TextInput
              style={{
                borderColor: "#e0dbdb",
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 10,
                height: 45,
              }}
            />
          </View>

          {/* Mobile no */}
          <View style={{ marginTop: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "900",
                marginBottom: 4,
                color: "gray",
              }}
            >
              Mobile no.
            </Text>

            <TextInput
              style={{
                borderColor: "#e0dbdb",
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 10,
                height: 45,
              }}
            />
          </View>

          {/* Address */}
          <View style={{ marginTop: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "900",
                marginBottom: 4,
                color: "gray",
              }}
            >
              Address
            </Text>

            <TextInput
              style={{
                borderColor: "#e0dbdb",
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 10,
                height: 45,
              }}
            />
          </View>

          {/* Landmark */}
          <View style={{ marginTop: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "900",
                marginBottom: 4,
                color: "gray",
              }}
            >
              Landmark
            </Text>

            <TextInput
              style={{
                borderColor: "#e0dbdb",
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 10,
                height: 45,
              }}
            />
          </View>

          {/* city + pinCode */}
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            {/* City  */}
            <View style={{ marginTop: 20, width: "48%" }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "900",
                  marginBottom: 4,
                  color: "gray",
                }}
              >
                City
              </Text>

              <TextInput
                style={{
                  borderColor: "#e0dbdb",
                  borderWidth: 1,
                  borderRadius: 8,
                  paddingHorizontal: 10,
                  height: 45,
                  flex: 1,
                }}
              />
            </View>

            {/* Code  */}
            <View style={{ marginTop: 20, width: "48%" }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "900",
                  marginBottom: 4,
                  color: "gray",
                }}
              >
                Pin Code
              </Text>

              <TextInput
                style={{
                  borderColor: "#e0dbdb",
                  borderWidth: 1,
                  borderRadius: 8,
                  paddingHorizontal: 10,
                  height: 45,
                }}
              />
            </View>
          </View>
        </View>

        {/* submit button */}
        <View
          style={{
            marginTop: 30,
            justifyContent: "center",
            alignItems: "center",
            borderColor: "teal",
            borderWidth: 1,
            padding: 15,
            borderRadius: 50,
            backgroundColor: "teal",
          }}
        >
          <Pressable
          onPress={() => navigation.navigate("BookingConfirm")}   
         >
          <Text  style={{ color: "white", fontSize: 15, fontWeight:500 }}>
              Submit Booking
          </Text>

         </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default onlineForm;
