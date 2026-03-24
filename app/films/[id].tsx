import { COLORS } from "@/constants/colors";
import { Film } from "@/types/interfaces";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Page = () => {
  const { id } = useLocalSearchParams();
  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const FAVORITE_KEY = "favorites";

  useEffect(() => {
    const fetchFilms = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://swapi.info/api/films/${id}`);
        const data = await response.json();
        setFilm(data);
        checkFavoriteStatus(data);
      } catch (error) {
        console.log("fetchFilms: " + error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, [id]);

  const checkFavoriteStatus = async (film: Film) => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITE_KEY);
      if (favorites) {
        const favoriteFilms = JSON.parse(favorites) as Film[];
        setIsFavorite(
          favoriteFilms.some((f) => f.episode_id === film.episode_id),
        );
      }
    } catch (error) {
      console.log("#function checkFavoriteStatus: " + error);
    }
  };

  const toggleFavorite = async () => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITE_KEY);
      let favoriteFilms = favorites ? JSON.parse(favorites) : [];

      if (isFavorite) {
        favoriteFilms = favoriteFilms.filter(
          (f: Film) => f.episode_id !== film?.episode_id,
        );
      } else {
        favoriteFilms.push(film);
      }

      await AsyncStorage.setItem(FAVORITE_KEY, JSON.stringify(favoriteFilms));
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.log("toggleFavorite: " + error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={COLORS.accent} />
      </View>
    );
  }

  if (!film) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>film not found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.detailsContainer}
      contentContainerStyle={styles.scrollContent}
    >
      <Stack.Screen
        options={{
          title: "",
          headerRight: () => (
            <TouchableOpacity
              onPress={toggleFavorite}
              style={styles.favoriteButton}
            >
              <Feather
                name={isFavorite ? "heart" : "heart"}
                size={20}
                color={isFavorite ? "#FF2D55" : COLORS.inactive}
              />
            </TouchableOpacity>
          ),
        }}
      />
      <View style={styles.headerSection}>
        <Text style={styles.episodeLabel}>EPISODE {film.episode_id}</Text>
        <Text style={styles.title}>{film.title}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{film.release_date}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.metaText}>{film.director}</Text>
        </View>
      </View>

      <View style={styles.contentSection}>
        <Text style={styles.sectionTitle}>opening crawl</Text>
        <Text style={styles.crawlText}>{film.opening_crawl}</Text>

        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>producer</Text>
            <Text style={styles.infoValue}>{film.producer}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
export default Page;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  detailsContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  favoriteButton: {
    marginRight: 16,
    padding: 8,
  },
  headerSection: {
    padding: 24,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  episodeLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textSecondary,
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "300",
    color: COLORS.text,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "400",
  },
  dot: {
    marginHorizontal: 8,
    color: COLORS.inactive,
  },
  contentSection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    textTransform: "lowercase",
    letterSpacing: 1,
    marginBottom: 16,
  },
  crawlText: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
    fontWeight: "300",
    fontStyle: "italic",
    marginBottom: 32,
  },
  infoGrid: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 24,
  },
  infoItem: {
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textTransform: "lowercase",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: "500",
  },
  errorText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
});
