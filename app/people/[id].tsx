import { COLORS } from "@/constants/colors";
import { People } from "@/types/interfaces";
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View, ActivityIndicator } from "react-native";

const Page = () => {
  const { id } = useLocalSearchParams();
  const [person, setPerson] = useState<People | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPerson = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://swapi.info/api/people/${id}`);
        const data = await response.json();
        setPerson(data);
      } catch (error) {
        console.log("fetchPerson error: " + error);
      } finally {
        setLoading(false);
      }
    };

    fetchPerson();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={COLORS.accent} />
      </View>
    );
  }

  if (!person) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>person not found</Text>
      </View>
    );
  }

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.detailsContainer} contentContainerStyle={styles.scrollContent}>
      <Stack.Screen options={{ title: "" }} />
      <View style={styles.headerSection}>
        <Text style={styles.title}>{person.name}</Text>
      </View>
      <View style={styles.contentSection}>
        <View style={styles.infoCard}>
          <InfoRow label="height" value={`${person.height} cm`} />
          <InfoRow label="mass" value={`${person.mass} kg`} />
          <InfoRow label="hair color" value={person.hair_color} />
          <InfoRow label="skin color" value={person.skin_color} />
          <InfoRow label="eye color" value={person.eye_color} />
          <InfoRow label="birth year" value={person.birth_year} />
          <InfoRow label="gender" value={person.gender} />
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
  headerSection: {
    padding: 24,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "300",
    color: COLORS.text,
  },
  contentSection: {
    padding: 24,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
  },
  infoLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: "400",
    textTransform: "lowercase",
  },
  infoValue: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "500",
  },
  errorText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
});
