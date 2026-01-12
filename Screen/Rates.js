import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import React, { useState } from "react";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Entypo from "@expo/vector-icons/Entypo";

const Rates = () => {

  const [openSection, setOpenSection] = useState(null);

 

  const splitAcData = [
    { id: 1, name: "Split AC Installation/Fitting", price: "₹ 1499" },
    { id: 2, name: "Split AC Removal", price: "₹ 699" },
    { id: 3, name: "Removing and Fitting on other wall", price: "₹ 999" },
    { id: 4, name: "Split AC jet pump service", price: "₹ 499" },
    { id: 5, name: "Split AC Chemical service", price: "₹ 1999" },
    { id: 6, name: "Split AC (Normal Servicing)", price: "₹ 1499" },
    { id: 7, name: "Split AC Gas Filling - 1 Ton", price: "₹ 1699" },
    { id: 8, name: "Split AC Gas Filling R 22 - 1.5 Ton", price: "₹ 1399" },
    { id: 9, name: "Split AC Gas Filling R 410 - 1.5", price: "₹ 3500" },
    { id: 10, name: "Split AC Gas Filling 32 - 1.5 Ton", price: "₹ 2950" },
  ];

  const windowAcData = [
    { id: 1, name: "Window AC Installation/Fitting", price: "₹ 1499" },
    { id: 2, name: "Window AC Removal", price: "₹ 699" },
    { id: 3, name: "Window AC Removal", price: "₹ 999" },
  ];

  const acRepairOtherData = [
    { id: 1, name: "AC Switch Installation ", price: "₹ 325" },
    { id: 2, name: "AC Stabiliser Installation", price: "₹ 429" },
    { id: 3, name: "AC Not Cooling", price: "On Inspection" },
  ];

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 8,
        paddingBottom: 150,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 12,
          padding: 10,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.15,
          shadowRadius: 10,
          elevation: 2,
        }}
      >
        <View
          style={{
            backgroundColor: "rgb(17, 206, 39)",
            borderRadius: 10,
            flexDirection: "row",
            alignItems: "center",
            padding: 10,
            width: "100%",
            marginTop: 5,
          }}
        >
          <EvilIcons name="check" size={24} color="white" />

          <Text
            style={{
              color: "white",
              fontSize: 15,
              lineHeight: 20,
              marginLeft: 8,
              flex: 1,
              flexWrap: "wrap",
            }}
          >
            Our inspection/home visit is Zero and is Free to give estimated cost
            for job.
          </Text>
        </View>

        <View style={{ marginTop: 20 }}>
          <Text style={{ fontWeight: 600, fontSize: 13 }}>
            Service Pricing(s)
          </Text>
        </View>

        {/* SPLIT AC */}

        <Pressable onPress={() => setOpenSection( openSection === "split" ? null : "split")} style={styles.AC}>
          <Entypo
            name={ openSection === "split" ? "circle-with-cross" : "circle-with-plus"}
            size={28}
            color={ openSection === "split" ? "red" : "teal"}
          />
          <Text
            style={{
              fontWeight: 600,
              fontSize: 13,
              color: openSection ===  "split" ? "red" : "teal",
            }}
          >
            SPLIT AC
          </Text>
        </Pressable>

        { openSection === "split" && (
          <View style={{ backgroundColor: "white" }}>
            {splitAcData.map((splitData, index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 10,
                  justifyContent: "space-between",
                  borderBottomWidth: 0.5,
                  borderBottomColor: "#B3B3B3",
                  marginTop: 5,
                }}
              >
                <Text style={{ fontSize: 13, color: "teal" }}>
                  {splitData.name}
                </Text>
                <Text style={{ color: "teal" }}>{splitData.price}</Text>
              </View>
            ))}
          </View>
        )}

        {/* WINDOW AC */}
        <Pressable onPress={() => setOpenSection(openSection === "window" ? null : "window")} style={styles.AC}>
          <Entypo
            name={ openSection === "window" ? "circle-with-cross" : "circle-with-plus"}
            size={28}
            color={ openSection === "window" ? "red" : "teal"}
          />
          <Text
            style={{
              fontWeight: 600,
              fontSize: 13,
              color: openSection === "window" ? "red" : "teal",
            }}
          >
            WINDOW AC
          </Text>
        </Pressable>

        { openSection === "window" && (
          <View style={{ backgroundColor: "white" }}>
            {windowAcData.map((windowData, inx) => (
              <View
                key={inx}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 10,
                  justifyContent: "space-between",
                  borderBottomWidth: 0.5,
                  borderBottomColor: "#B3B3B3",
                  marginTop: 5,
                }}
              >
                <Text style={{ fontSize: 13, color: "teal" }}>
                  {windowData.name}
                </Text>
                <Text style={{ color: "teal" }}>{windowData.price}</Text>
              </View>
            ))}
          </View>
        )}

        {/* AC REPAIR OTHERS */}

        <Pressable
          onPress={() => setOpenSection(openSection === "otherService" ? null : "otherService")}
          style={[styles.AC, styles.lastAC]}
        >
          <Entypo
            name={ openSection === "otherService" ? "circle-with-cross" : "circle-with-plus"}
            size={28}
            color={ openSection === "otherService" ? "red" : "teal"}
          />
          <Text
            style={{
              fontWeight: 600,
              fontSize: 13,
              color: openSection === "otherService" ? "red" : "teal",
            }}
          >
            AC REPAIR OTHERS
          </Text>
        </Pressable>

        { openSection === "otherService" && (
          <View style={{ backgroundColor: "white" }}>
            {acRepairOtherData.map((otherData, ind) => (
              <View
                key={ind}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 10,
                  justifyContent: "space-between",
                  borderBottomWidth: 0.5,
                  borderBottomColor: "#B3B3B3",
                  marginTop: 5,
                }}
              >
                <Text style={{ fontSize: 13, color: "teal" }}>
                  {otherData.name}
                </Text>
                <Text style={{ color: "teal" }}>{otherData.price}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default Rates;
const styles = StyleSheet.create({
  AC: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    borderBottomColor: "#B3B3B3",
    borderBottomWidth: 0.5,
    paddingVertical: 10,
  },
  lastAC: {
    marginBottom: 20,
  },
});
