import { COLORS } from "@/constants/colors";
import { Film } from "@/types/interfaces";
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const FilmItem = ({ item }: { item: Film }) => {
  const id = item.url.split("/").filter(Boolean).pop();

  return (
    <Link href={`/films/${id}`} asChild>
      <TouchableOpacity activeOpacity={0.7}>
        <View style={styles.filmItem}>
          <Text style={styles.filmTitle}>{item.title}</Text>
          <View style={styles.attributeContainer}>
            <Text style={styles.filmAttributes}>Episode: {item.episode_id}</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.filmAttributes}>{item.release_date}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
};
export default FilmItem;

const styles = StyleSheet.create({
  filmItem: {
    backgroundColor: COLORS.surface,
    padding: 18,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  filmTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    letterSpacing: 0.2,
    marginBottom: 4,
  },
  attributeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  filmAttributes: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: "400",
  },
  dot: {
    color: COLORS.inactive,
    marginHorizontal: 6,
    fontSize: 12,
  },
});
