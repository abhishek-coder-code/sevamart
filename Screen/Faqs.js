import { View, Text, ScrollView, Pressable } from "react-native";
import React, { useState } from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const Faqs = () => {
  const [question, SetQuestion] = useState(false);
  const [questionone, SetQuestionOne] = useState(false);

  return (
    <ScrollView style={{ padding: 8 }}>
      {/* question */}
      <View
        style={{
          backgroundColor: "white",
          padding: 10,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.15,
          shadowRadius: 10,
          elevation: 2,
        }}
      >
        <Pressable
          onPress={() => SetQuestion(!question)}
          style={{ flexDirection: "row", gap: 5 }}
        >
          <FontAwesome
            name="hand-o-right"
            size={20}
            color={question ? "#FF5722" : "gray"}
          />
          <Text style={{ color: question ? "#FF5722" : "gray" }}>
            Do we offer any VISIT / Inspection Charge for Air Conditioner Repair
            Service?{" "}
          </Text>
        </Pressable>

        {question && (
          <View
            style={{
              marginTop: 6,
              padding: 4,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "gray" }}>
              Ans:No we don't charge any amount to visit your home and quote
              price for repair after getting quote you can decide to get repair
              done or not.
            </Text>
          </View>
        )}
      </View>

      {/* question 1 */}
      <View
        style={{
          backgroundColor: "white",
          padding: 10,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.15,
          shadowRadius: 10,
          elevation: 2,
          marginTop: 9,
        }}
      >
        <Pressable
          onPress={() => SetQuestionOne(!questionone)}
          style={{
            flexDirection: "row",
            gap: 5,
            alignItems: "flex-start",
            flex: 1,
          }}
        >
          <FontAwesome
            name="hand-o-right"
            size={20}
            color={questionone ? "#FF5722" : "gray"}
          />
          <Text
            style={{
              color: questionone ? "#FF5722" : "gray",
              flex: 1,
              flexWrap: "wrap",
            }}
          >
            What types of Refrigerator problems do you repair?{" "}
          </Text>
        </Pressable>

        {questionone && (
          <View
            style={{
              marginTop: 6,
              padding: 4,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "gray" }}>
              Ans: We repair all types of refrigerator issues such as cooling
              problems, gas leakage, compressor faults, water leakage, unusual
              noise, and power issues for all major refrigerator brands.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default Faqs;
