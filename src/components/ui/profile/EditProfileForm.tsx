import { useEffect, useState } from "react";
import { router } from "expo-router";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import { useAuth } from "@/hooks/useAuth";

import {
  useEditProfile,
} from "@/hooks/useEditProfile";

const CONDITIONS = [
  "Diabetes",
  "Celiaquía",
  "Hipertensión",
];

export default function EditProfileForm() {

  const { session } = useAuth();

  const userId = session?.user?.id;

  const {
    profile,
    saveProfile,
    loading,
    loadingProfile,
    error,
  } = useEditProfile();

  const [fullName, setFullName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [birthDate, setBirthDate] =
    useState("");

  const [conditions, setConditions] =
    useState<string[]>([]);

  // sincronizar estados locales
  // con profile del hook
  useEffect(() => {

    if (!profile) return;

    setFullName(
      profile.full_name || ""
    );

    setPhone(
      profile.phone_number || ""
    );

    setBirthDate(
      profile.birth_date || ""
    );

    
    if (profile.conditions) {
        setConditions(
          profile.conditions.map(
            (condition: any) =>
              condition.name
        )
      );
    }

  }, [profile]);

  const toggleCondition = (
    condition: string
  ) => {

    if (
      conditions.includes(condition)
    ) {

      setConditions(
        conditions.filter(
          c => c !== condition
        )
      );

    } else {

      setConditions([
        ...conditions,
        condition,
      ]);
    }
  };

  const handleSave = async () => {

    if (!userId) return;

    const success =
      await saveProfile({
        userId,
        fullName,
        phone,
        birthDate,
        conditions,
      });

    if (success) {
      router.back();
    }
  };

  if (loadingProfile) {

    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (

    <ScrollView
      contentContainerStyle={
        styles.container
      }
    >

      <Text style={styles.title}>
        Ingrese sus datos personales
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre completo"
        value={fullName}
        onChangeText={setFullName}
      />

      <TextInput
        style={styles.input}
        placeholder="Teléfono"
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        style={styles.input}
        placeholder="Fecha de nacimiento"
        value={birthDate}
        onChangeText={setBirthDate}
      />

      <View style={styles.conditionsBox}>

        <Text style={styles.conditionsTitle}>
          Seleccione una condición
        </Text>

        {
          CONDITIONS.map(condition => (

            <TouchableOpacity
              key={condition}
              style={
                styles.conditionItem
              }
              onPress={() =>
                toggleCondition(
                  condition
                )
              }
            >

              <Text>
                {
                  conditions.includes(
                    condition
                  )
                    ? "☑"
                    : "☐"
                }
              </Text>

              <Text
                style={
                  styles.conditionText
                }
              >
                {condition}
              </Text>

            </TouchableOpacity>
          ))
        }

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleSave}
        disabled={loading}
      >

        <Text style={styles.buttonText}>

          {
            loading
              ? "Guardando..."
              : "Guardar datos"
          }

        </Text>

      </TouchableOpacity>

      {
        error && (

          <Text style={styles.error}>
            {error}
          </Text>
        )
      }

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
  },

  conditionsBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },

  conditionsTitle: {
    fontWeight: "bold",
    marginBottom: 12,
  },

  conditionItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  conditionText: {
    marginLeft: 10,
  },

  button: {
    backgroundColor: "#4A90E2",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  error: {
    color: "red",
    marginTop: 16,
    textAlign: "center",
  },
});