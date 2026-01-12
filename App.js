import { View, Text } from "react-native";
import React from "react";
import Header from "./Screen/Header";
import Banner from "./Screen/Banner";
import ServiceCard from "./Screen/ServiceCard";
import Allservices from "./Screen/Allservices";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import BookForm from "./Screen/BookForm";
import BookFreeVisit from "./Screen/BookFreeVisit";
import Rates from "./Screen/Rates";
import Faqs from "./Screen/Faqs";
import onlineForm from "./Screen/onlineForm";
import BookingConfirm from "./Screen/BookingConfirm";


const Stack = createNativeStackNavigator();
const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <Banner />
      <ServiceCard />
    </SafeAreaView>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false}}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Allservices" component={Allservices}  />
        <Stack.Screen name="BookForm" component={BookForm} />

        <Stack.Screen name="BookFreeVisit" component={BookFreeVisit}/>

        <Stack.Screen name="Rates" component={Rates}/>

        <Stack.Screen name="Faqs" component={Faqs}/>

        <Stack.Screen name="onlineForm" component={onlineForm}/>

        <Stack.Screen name="BookingConfirm" component={BookingConfirm}/>



      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
