import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Pressable,
  Platform,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Feather from "@expo/vector-icons/Feather";
import Fontisto from "@expo/vector-icons/Fontisto";
import Entypo from "@expo/vector-icons/Entypo";
import Ionicons from "@expo/vector-icons/Ionicons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";

const BookFreeVisit = () => {
  const [showPicker, setShowPicker] = useState(false);
  const [date, setDate] = useState(null);
  const [chooseTime, setChooseTime] = useState(null);

  const [tick, setTick] = useState(false);

  const navigation = useNavigation();

  const timeSlots = [
    "08 AM - 11 AM",
    "11 AM - 01 PM",
    "01 PM - 04 PM",
    "04 PM - 07 PM",
  ];

  const onChange = (event, selectedDate) => {
    setShowPicker(false);

    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const today = new Date();
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1);

  return (
    <View style={Styles.container}>
      <ScrollView>
        <Text style={Styles.servicetext}>Service Details</Text>

        {/* Date */}
        <View style={Styles.needService}>
          <Text style={{ fontSize: 16, fontWeight: 500, color: "red" }}>
            When do you need Service ?
          </Text>

          <Pressable
            onPress={() => setShowPicker(true)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              borderColor: "#ccc",
              borderWidth: 1,
              borderRadius: 10,
              paddingHorizontal: 12,
            }}
          >
            <TextInput
              placeholder=" Select Date"
              value={date ? date.toDateString() : ""}
              editable={false}
              style={{
                flex: 1,
                height: 45,
              }}
            />
            <Entypo
              name={showPicker ? "chevron-up" : "chevron-down"}
              size={24}
              color="gray"
            />
          </Pressable>

          {showPicker && (
            <DateTimePicker
              value={date || today}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              minimumDate={today}
              maximumDate={endOfMonth}
              onChange={onChange}
            ></DateTimePicker>
          )}
        </View>

        {/* Time  */}
        <View>
          <Text style={{ fontSize: 16, fontWeight: 400, marginTop: 15 }}>
            Service Time Preference
          </Text>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 10,
              marginTop: 10,
            }}
          >
            {timeSlots.map((item) => (
              <Pressable
                key={item}
                onPress={() => setChooseTime(item)}
                style={[
                  Styles.timeBOx,
                  {
                    backgroundColor: chooseTime === item ? "red" : "white",
                    borderColor: chooseTime === item ? "red" : "#ccc",
                  },
                ]}
              >
                <Text
                  style={{
                    color: chooseTime === item ? "white" : "black",
                    fontWeight: 500,
                  }}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Requirement(s) */}

        <View style={{ marginTop: 10 }}>
          <Text style={{ fontWeight: 300, fontSize: 15 }}>Requirements(s)</Text>

          <View style={{ gap: 2 }}>
            <Pressable
              onPress={() => setTick(!tick)}
              style={Styles.Requirement}
            >
              <Feather name="square" size={20} color="black" />
              <Text>AC Repair/Service</Text>
            </Pressable>
          </View>
        </View>

        {/* online booking appointment */}

        <View
          style={{
            alignItems: "center",
            padding: 12,
            marginTop: 20,
            borderRadius: 50,
            flexDirection: "row",
            justifyContent: "center",
            gap: 10,
            backgroundColor: "teal",
          }}
        >
          <Fontisto name="date" size={18} color="white" />
          <Pressable onPress={() => navigation.navigate("onlineForm")}>
            <Text style={{color: "white", fontWeight: 600,  }}>
              Book Appointment Online
            </Text>
            {
              
            }
          </Pressable>
        </View>

        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 12 }}
        >
          <View style={{ flex: 1, height: 1, backgroundColor: "gray" }} />
          <Text
            style={{
              color: "gray",
              fontSize: 13,
              backgroundColor: "#e4e1e1",
              fontWeight: 400,
              padding: 3,
            }}
          >
            OR Book Via Call (8AM to 7PM)
          </Text>
          <View style={{ flex: 1, height: 1, backgroundColor: "gray" }} />
        </View>

        {/* Calling */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 12,
            borderWidth: 1,
            borderColor: "teal",
            borderRadius: 50,
            paddingVertical: 10,
            gap: 10,
          }}
        >
          <Ionicons name="call" size={18} color="teal" />
          <Text style={{ color: "teal", fontWeight: "bold" }}>9199032431</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default BookFreeVisit;

const Styles = StyleSheet.create({
  container: {
    padding: 8,
  },

  servicetext: {
    fontSize: 20,
    fontWeight: 700,
    textDecorationLine: "underline",
  },
  needService: {
    marginTop: 20,
    gap: 5,
  },

  timeBOx: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  Requirement: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },
});
