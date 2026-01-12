import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";

const ServiceCard = () => {
  const navigation = useNavigation();

  const CardData = [
    {
      id: 1,
      img: "https://sevamart.com/upload/category/air-conditioner-repair-icon.png",
      documentation: "Air Conditioner Repair",
    },

    {
      id: 2,
      img: "https://sevamart.com/upload/category/refrigerator-repair-icon.png",
      documentation: "Refrigeators  Repair",
    },

    {
      id: 3,
      img: "https://sevamart.com/upload/category/washing-machine-repair-icon.png",
      documentation: "Washing machine Repair",
    },

    {
      id: 4,
      img: "https://sevamart.com/upload/category/water-purifier-repair-icon.png",
      documentation: "Water Puiffier Repair",
    },

    {
      id: 5,
      img: "https://sevamart.com/images/more.png",
      documentation: "All services",
    },
  ];

  return (
    <View style={{ padding: 10, marginTop: 10 }}>
      <Text
        style={{ fontSize: 16, fontWeight: 500, color: "rgba(242, 96, 5, 1)" }}
      >
        Trending Services in our locality
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {CardData.map((data, index) => (
          <Pressable
            key={index}
            onPress={() => {
              if (data.id === 5) {
                navigation.navigate("Allservices");
              } else {
                navigation.navigate("BookForm");
              }
            }}
            style={{
              width: data.id === 5 ? "100%" : "48%",
              padding: 18,
              marginTop: 5,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={{ uri: data.img }}
              style={{ width: 60, height: 60 }}
            />
            <Text
              style={{
                fontSize: 14,
                textAlign: "center",
                fontWeight: 500,
                color: "gray",
                marginTop: 5,
              }}
            >
              {data.documentation}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default ServiceCard;
