import { COLORS } from "@/constants/colors";
import { People } from "@/types/interfaces";
import { Href, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ListEmptyComponent from "@/components/ListEmptyComponent";

const Page = () => {
  const router = useRouter();
  const [people, setPeople] = useState<People[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchPeople = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://swapi.info/api/people");
      const data = await response.json();
      setPeople(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPeople();
  };

  const renderItem = ({ item }: { item: People }) => {
    const id = item.url.split("/").filter(Boolean).pop();
    return (
      <TouchableOpacity
        style={styles.peopleItem}
        activeOpacity={0.7}
        onPress={() => {
          if (id) {
            router.push(`/people/${id}` as Href);
          }
        }}
      >
        <Text style={styles.peopleName}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={people}
        keyExtractor={(item) => item.name}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            tintColor={COLORS.accent}
          />
        }
        ListEmptyComponent={
          <ListEmptyComponent loading={loading} message="no people found" />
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
  peopleItem: {
    backgroundColor: COLORS.surface,
    padding: 18,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
  },
  peopleName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "500",
    letterSpacing: 0.2,
  },
});
