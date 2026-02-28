import {
  StyleSheet,
  View,
  Animated,
  Easing,
  Button,
  Platform,
  Dimensions,
} from "react-native";
import { useRef, useEffect, useState } from "react";

const ANIMATION = {
  imageHeight: 150,
  distance: 100,
  duration: 400,
  jumpHeight: 200,
  rotations: 1,
  rotateElasticity: 1.4,
  rotationDuration: 600,
};
const SLIDE = { right: ANIMATION.distance, left: -ANIMATION.distance };
const FACE = { right: 0, left: 180 };
const FLIP = { front: ANIMATION.rotations, back: -ANIMATION.rotations };
const USE_NATIVE_DRIVER = Platform.OS !== "web";

export default function App() {
  const [isHidden, setIsHidden] = useState(false);
  const flags = useRef({ isJumping: false }).current;
  const startY = -Dimensions.get("window").height;
  const translateY = useRef(new Animated.Value(startY)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const rotateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  const rotateYStyles = rotateY.interpolate({
    inputRange: [FACE.right, FACE.left],
    outputRange: ["0deg", "180deg"],
  });

  const rotateStyles = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const animate = (value, toValue, settings) =>
    Animated.timing(value, {
      toValue,
      duration: ANIMATION.duration,
      easing: Easing.sin,
      useNativeDriver: USE_NATIVE_DRIVER,
      ...settings,
    });

  const animateJump = () =>
    Animated.sequence([
      animate(translateY, translateY._value - ANIMATION.jumpHeight, {
        duration: ANIMATION.duration * 0.6,
      }),
      animate(translateY, translateY._value, {
        duration: ANIMATION.duration * 0.4,
        easing: Easing.bounce,
      }),
    ]);

  const slide = (slideDistance) => {
    if (flags.isJumping) return;
    setFacing(slideDistance);
    animate(translateX, translateX._value + slideDistance).start();
  };

  const setFacing = (distance) =>
    rotateY.setValue(distance > 0 ? FACE.right : FACE.left);

  const drop = () => {
    animate(translateY, 0, {
      duration: ANIMATION.duration * 2.5,
      easing: Easing.bounce,
      delay: ANIMATION.duration * 2.5,
    }).start();
  };

  const jump = () => {
    if (flags.isJumping) return;
    flags.isJumping = true;
    animateJump().start(() => (flags.isJumping = false));
  };

  const jumpAndSlide = (slideDistance) => {
    if (flags.isJumping) return;
    flags.isJumping = true;
    setFacing(slideDistance);
    Animated.parallel([
      animateJump(),
      animate(translateX, translateX._value + slideDistance),
    ]).start(() => (flags.isJumping = false));
  };

  const toggleOpacity = () =>
    animate(opacity, isHidden ? 1 : 0).start(() => setIsHidden(!isHidden));

  const flip = (value) => {
    rotate.setValue(0);
    animate(rotate, value, {
      easing: Easing.elastic(ANIMATION.rotateElasticity),
      duration: ANIMATION.rotationDuration,
    }).start();
  };

  useEffect(() => {
    drop();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require("./assets/character.png")}
        resizeMode="contain"
        style={{
          height: ANIMATION.imageHeight,
          opacity,
          transform: [
            { translateX },
            { translateY },
            { rotateY: rotateYStyles },
            { rotate: rotateStyles },
          ],
        }}
      />
      <View style={styles.controlsContainer}>
        <View style={styles.buttonRow}>
          <Button title="◀ Slide" onPress={() => slide(SLIDE.left)} />
          <Button title="Jump" onPress={jump} />
          <Button title="Slide ▶" onPress={() => slide(SLIDE.right)} />
        </View>
        <View style={styles.buttonRow}>
          <Button title="◀ Jump" onPress={() => jumpAndSlide(SLIDE.left)} />
          <Button title={isHidden ? "Show" : "Hide"} onPress={toggleOpacity} />
          <Button title="Jump ▶" onPress={() => jumpAndSlide(SLIDE.right)} />
        </View>
        <View style={[styles.buttonRow, { justifyContent: "center", gap: 8 }]}>
          <Button title="↺ Flip" onPress={() => flip(FLIP.back)} />
          <Button title="Flip ↻" onPress={() => flip(FLIP.front)} />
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
