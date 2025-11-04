import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Image,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import axios from "axios";

const { width, height } = Dimensions.get("window");

export default function Imagens() {
  const [images, setImages] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const opacity = useSharedValue(1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Carrega as imagens da NASA
  useEffect(() => {
    fetchImages();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const fetchImages = async () => {
    try {
      const res = await axios.get(
        "https://images-api.nasa.gov/search?q=space&media_type=image"
      );
      const items = res.data.collection.items;
      const urls = items
        .map((item: any) => item.links && item.links[0]?.href)
        .filter(Boolean)
        .slice(0, 20);

      setImages(urls);
      setLoading(false);
    } catch (err) {
      console.error("Erro ao buscar imagens da NASA:", err);
    }
  };

  // Animação de opacidade
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: withTiming(opacity.value, { duration: 1000 }),
  }));

  // Inicia o slideshow
  const startSlideshow = () => {
    if (running || images.length === 0) return;
    setRunning(true);

    timer.current = setInterval(() => {
      opacity.value = 0;
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % images.length);
        opacity.value = 1;
      }, 1000);
    }, 4000);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.text}>Carregando imagens da NASA...</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={startSlideshow}
      activeOpacity={0.8}
    >
      <Animated.View style={[styles.imageBox, animatedStyle]}>
        <Image source={{ uri: images[index] }} style={styles.image} />
        <Text style={styles.label}>
          Imagem {index + 1} / {images.length}
        </Text>
      </Animated.View>
      {!running && (
        <Text style={styles.tapText}>Toque para iniciar o slideshow 🚀</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0C1E",
    alignItems: "center",
    justifyContent: "center",
  },
  imageBox: {
    width,
    height,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: width * 0.9,
    height: height * 0.6,
    borderRadius: 20,
    resizeMode: "cover",
  },
  label: {
    position: "absolute",
    bottom: 50,
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },
  text: {
    marginTop: 10,
    color: "#fff",
    fontSize: 16,
  },
  tapText: {
    position: "absolute",
    bottom: 80,
    color: "#A8A8FF",
    fontSize: 16,
    opacity: 0.8,
  },
});
