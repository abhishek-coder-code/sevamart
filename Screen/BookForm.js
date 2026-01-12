import { View, Text, Pressable } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "./Header";
import BookFreeVisit from "./BookFreeVisit";
import Rates from "./Rates";
import Faqs from "./Faqs";
import Fontisto from "@expo/vector-icons/Fontisto";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AntDesign from "@expo/vector-icons/AntDesign";

const BookForm = () => {
  const [tab, setTab] = useState("BookFreeVisit");

  return (
    <SafeAreaView>
      <Header />
      <View
        style={{
          flexDirection: "row",
          marginTop: 20,
          overflow: "hidden",
          gap:4,
          padding:8
        }}
      >
        {/* Book Free Visit */}
        <Pressable
          onPress={() => {
            setTab("BookFreeVisit");
          }}
          style={{ flex: 1}}
        >
          <View
            style={{
              paddingVertical: 15,
              // backgroundColor: "#ede6e6ff",
               backgroundColor:  tab === "BookFreeVisit" ? "rgba(217, 234, 240, 1)" :"#ede6e6ff",
              alignItems: "center",
              justifyContent: "center",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              flexDirection: "row",
              gap: 6,
              borderBottomColor: tab === "BookFreeVisit" ? "red" : "#ede6e6ff",
              borderBottomWidth: 2,
            }}
          >
            <Fontisto
              name="date"
              size={16}
              color={tab === "BookFreeVisit" ? "red" : "black"}
            />
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 15,
                color: tab === "BookFreeVisit" ? "red" : "black",
              }}
            >
              Book Visit
            </Text>
          </View>
        </Pressable>

        {/* rates */}
        <Pressable onPress={() => setTab("Rate")} style={{ flex: 1 }}>
          <View
            style={{
              paddingVertical: 15,
               backgroundColor:  tab === "Rate" ? "rgba(217, 234, 240, 1)" :"#ede6e6ff",
              alignItems: "center",
              justifyContent: "center",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              flexDirection: "row",
              gap: 6,
              borderBottomColor: tab === "Rate" ? "red":"#ede6e6ff",
              borderBottomWidth: 2,
            }}
          >
            <MaterialIcons
              name="currency-rupee"
              size={16}
              color={tab === "Rate" ? "red" : "black"}
            />
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 15,
                color: tab === "Rate" ? "red" : "black",
              }}
            >
              Rate(s)
            </Text>
          </View>
        </Pressable>

        {/* Faqs */}
        <Pressable onPress={() => setTab("Faqs")} style={{ flex: 1 }}>
          <View
            style={{
              paddingVertical: 15,
               backgroundColor:  tab === "Faqs" ? "rgba(217, 234, 240, 1)" :"#ede6e6ff",
              alignItems: "center",
              justifyContent: "center",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              flexDirection: "row",
              gap: 6,
              borderBottomColor: tab === "Faqs" ? "red" : "#ede6e6ff",
              borderBottomWidth: 2,
            }}
          >
            <AntDesign
              name="question-circle"
              size={16}
              color={tab === "Faqs" ? "red" : "black"}
            />
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 15,
                color: tab === "Faqs" ? "red" : "black",
              }}
            >
              FAQs
            </Text>
          </View>
        </Pressable>
      </View>

      {tab === "BookFreeVisit" && <BookFreeVisit />}
      {tab === "Rate" && <Rates />}
      {tab === "Faqs" && <Faqs />}
    </SafeAreaView>
  );
};
export default BookForm;
