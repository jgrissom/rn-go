import { StyleSheet, View, Animated, Button } from "react-native";

const ANIMATION = {
  imageHeight: 150,
};

export default function App() {
  const translateX = new Animated.Value(-120);

  const slide = (slideDistance) => {
    translateX.setValue(slideDistance);
  };

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require("./assets/character.png")}
        resizeMode="contain"
        style={{
          height: ANIMATION.imageHeight,
          transform: [{ translateX: translateX }],
        }}
      />
      <View style={styles.controlsContainer}>
        <View style={styles.buttonRow}>
          <Button title="◀ Slide" onPress={() => slide(-120)} />
          <Button title="Slide ▶" onPress={() => slide(120)} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: "#bef0ff",
    paddingTop: 200,
  },
  controlsContainer: {
    backgroundColor: "#E7D9E6",
    paddingBottom: 20,
    paddingTop: 10,
    paddingHorizontal: 20,
    borderTopColor: "#888098",
    borderTopWidth: 1,
    minHeight: 220,
    width: "100%",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
});
