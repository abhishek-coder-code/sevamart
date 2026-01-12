import { View, FlatList, Image } from "react-native";
import React, { useEffect, useRef, useState } from "react";

const Banner = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const CarusoleWidth = 350;
  const flatListRef = useRef();

  const CarusoleData = [
    {
      id: "1",
      image: "https://sevamart.com/upload/banners/banner_1647873682.png",
    },
    {
      id: "2",
      image: "https://sevamart.com/upload/banners/banner_1627797128.jpg",
    },
    {
      id: "3",
      image: "https://sevamart.com/upload/banners/banner_1627797144.jpg",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (activeIndex === CarusoleData.length - 1) {
        flatListRef.current.scrollToIndex({
          index: 0,
          animated: true,
        });
      } else {
        flatListRef.current.scrollToIndex({
          index: activeIndex + 1,
          animated: true,
        });
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  // Scrollhandle
  const handleScroll = (event) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollX / (CarusoleWidth + 10));
    setActiveIndex(index);
  };

  // Dot indicator
  const renderDot = () =>
    CarusoleData.map((dot, index) => (
      <View
        key={index}
        style={{
          height: 6,
          width: activeIndex === index ? 30 : 6,
          backgroundColor: activeIndex === index ? "green" : "red",
          borderRadius: 3,
          marginHorizontal: 4,
        }}
      />
    ));

  // Display images
  const renderItem = ({ item, index }) => {
    return (
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          marginTop: 10,
          padding: 5,
        }}
      >
        <Image
          key={index}
          source={{ uri: item.image }}
          style={{ height: 180, width: CarusoleWidth, borderRadius: 20 }}
        />
      </View>
    );
  };

  return (
    <View>
      <FlatList
        data={CarusoleData}
        renderItem={renderItem}
        horizontal={true}
        snapToInterval={CarusoleWidth + 10}
        decelerationRate="fast"
        pagingEnabled
        onScroll={handleScroll}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        ref={flatListRef}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 12,
        }}
      >
        {renderDot()}
      </View>
    </View>
  );
};

export default Banner;
