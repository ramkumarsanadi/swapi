import { COLORS } from "@/constants/colors";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

interface ListEmptyComponentProps {
  loading: boolean;
  message?: string;
}

const ListEmptyComponent = ({
  loading,
  message = "no data found",
}: ListEmptyComponentProps) => {
  return (
    <View style={styles.listEmptyContainer}>
      {loading ? (
        <ActivityIndicator size="small" color={COLORS.accent} />
      ) : (
        <Text style={styles.emptyText}>{message}</Text>
      )}
    </View>
  );
};
export default ListEmptyComponent;

const styles = StyleSheet.create({
  listEmptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: 300,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: "400",
  },
});
