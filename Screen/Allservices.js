import { View, Text, Pressable, Image, ScrollView } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "./Header";
import Entypo from "@expo/vector-icons/Entypo";

const Allservices = () => {
  const repairandMaintenance = [
    {
      id: 1,
      image:
        "https://sevamart.com/upload/category/air-conditioner-repair-icon.png",
      name: "Air Conditioner Repair",
    },

    {
      id: 2,
      image:
        "https://sevamart.com/upload/category/refrigerator-repair-icon.png",
      name: "Refrigerator Repair",
    },

    {
      id: 3,
      image:
        "https://sevamart.com/upload/category/washing-machine-repair-icon.png",
      name: "Washing Machine Repair",
    },

    {
      id: 4,
      image:
        "https://sevamart.com/upload/category/home-appliances-repair-icon.png",
      name: "Home Appliances Repair",
    },

    {
      id: 5,
      image:
        "https://sevamart.com/upload/category/water-purifier-repair-icon.png",
      name: "Water Purifier Repair",
    },

     {
      id: 6,
      image:
        "https://sevamart.com/upload/category/computer-laptop-repair-icon.png",
      name: "Computer & Laptop Repair",
    },

     {
      id: 7,
      image:
        "https://sevamart.com/upload/category/geyser-repair-icon.png",
      name: "Geyser Repair",
    },
  ];

  const [repairOpen, setRepairOpen] = useState(false);
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <ScrollView>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 15, fontWeight: 600 }}>All Services</Text>

        {/* repair Box */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 10,
            marginTop: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.15,
            shadowRadius: 10,
            elevation: 2,
          }}
        >
          {/* Repair & Maintenance */}
          <View>
            <Pressable
              onPress={() => setRepairOpen(!repairOpen)}
              style={{
                borderBottomColor: "rgba(187, 189, 191, 1)",
                borderBottomWidth: 0.5,
                padding: 16,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontWeight: 500,
                  color: repairOpen ? "green" : "rgba(105, 109, 114, 1)",
                }}
              >
                Repair & Maintenance
              </Text>
              <Entypo
                name={repairOpen ? "chevron-up" : "chevron-down"}
                size={24}
                color={repairOpen ? "green" : "gray"}
              />
            </Pressable>

            {repairOpen && (
              <View style={{ backgroundColor: "#fafafa" }}>
                {repairandMaintenance.map((data) => (
                  <View
                    key={data.id}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      padding: 15,
                    }}
                  >
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#E0E0E0",
                        borderRadius: 25,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        source={{ uri: data.image }}
                        style={{ width: 35, height: 35 }}
                      />
                    </View>

                    <Text
                      style={{
                        marginLeft: 12,
                        fontSize: 14,
                        fontWeight: 500,
                        color: "rgba(78, 61, 177, 0.9)",
                      }}
                    >
                      {data.name}
                    </Text>
                  </View>
                ))}
              </View>
            )}




            {/* work left on this two view */}

            <View
              style={{
                borderBottomColor: "rgba(187, 189, 191, 1)",
                borderBottomWidth: 0.5,
                padding: 16,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{ fontWeight: 500, color: "rgba(105, 109, 114, 1)" }}
              >
                Home Decor
              </Text>
              <Entypo name="chevron-down" size={24} color="gray" />
            </View>

            <View
              style={{
                padding: 16,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{ fontWeight: 500, color: "rgba(105, 109, 114, 1)" }}
              >
                Business
              </Text>
              <Entypo name="chevron-down" size={24} color="gray" />
            </View>
          </View>
        </View>

        <View style={{ paddingVertical: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: 600 }}>
            Trusted & Reliable Services
          </Text>
          <Text style={{ fontWeight: 300, color: "gray", marginTop: 10 }}>
            Get instant Repair-Maintenance, Beauty-Fitness & Business Services
            at doorstep in Patna.
          </Text>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Allservices;
