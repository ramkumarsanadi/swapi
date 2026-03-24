import { COLORS } from "@/constants/colors";
import { Film } from "@/types/interfaces";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFocusEffect } from "expo-router";

const Page = () => {
  const [favoriteFilm, setFavoriteFilm] = useState<Film[]>([]);
  const FAVORITE_KEY = "favorites";
  const [refreshing, setRefreshing] = useState(false);

  const fetchFavorites = async () => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITE_KEY);
      if (favorites) {
        const favoriteFilms = JSON.parse(favorites) as Film[];
        setFavoriteFilm(favoriteFilms);
      } else {
        setFavoriteFilm([]);
      }
    } catch (error) {
      console.log("#function fetchFavorites: " + error);
    } finally {
      setRefreshing(false);
    }
  };

  const removeFavorite = async (episodeIdToRemove: number) => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITE_KEY);
      if (favorites) {
        let favoriteFilms = JSON.parse(favorites) as Film[];
        favoriteFilms = favoriteFilms.filter(
          (f: Film) => f.episode_id !== episodeIdToRemove,
        );
        await AsyncStorage.setItem(FAVORITE_KEY, JSON.stringify(favoriteFilms));
        setFavoriteFilm(favoriteFilms);
      }
    } catch (error) {
      console.log("removeFavorite: " + error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchFavorites();
    }, []),
  );

  const renderItem = ({ item }: { item: Film }) => {
    return (
      <View style={styles.filmItemContainer}>
        <View style={styles.filmInfo}>
          <Text style={styles.filmTitle}>{item.title}</Text>
          <Text style={styles.filmSubtitle}>Episode {item.episode_id}</Text>
        </View>
        <TouchableOpacity 
          onPress={() => removeFavorite(item.episode_id)}
          style={styles.deleteButton}
        >
          <Feather name="trash-2" size={18} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchFavorites();
  };

  if (favoriteFilm.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Feather name="heart" size={48} color={COLORS.inactive} style={{ marginBottom: 16 }} />
        <Text style={styles.noFilmsText}>no favorites yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteFilm}
        keyExtractor={(item) => item.episode_id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            tintColor={COLORS.accent}
          />
        }
      />
    </View>
  );
};
export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingVertical: 12,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  noFilmsText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: "400",
  },
  filmItemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    backgroundColor: COLORS.surface,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filmInfo: {
    flex: 1,
  },
  filmTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 4,
  },
  filmSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 12,
  },
});
