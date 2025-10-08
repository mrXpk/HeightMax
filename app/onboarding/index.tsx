import { useRouter } from "expo-router";
import React, { useState } from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

type Gender = "male" | "female" | "other" | null;

export default function OnboardingGender() {
  const router = useRouter();
  const [gender, setGender] = useState<Gender>(null);
  const progress = 0.04; // 1st step out of ~25

  const bg = "#E0E0E0"; // light gray from mock
  const titleColor = "#1E1E1E";
  const subtitleColor = "#7A7A7A";
  const activeBtnBg = "#242424";
  const inactiveBtnBg = "#F7EDED";
  const activeText = "#FFFFFF";
  const inactiveText = "#1F1F1F";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      {/* Top bar: back + progress */}
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <TouchableOpacity
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#D8D8D8", alignItems: "center", justifyContent: "center" }}
          >
            <Text style={{ fontSize: 18, color: "#333" }}>←</Text>
          </TouchableOpacity>
          <View style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: "#D1D1D1", overflow: "hidden" }}>
            <View style={{ width: `${Math.max(4, Math.min(100, progress * 100))}%`, height: "100%", backgroundColor: "#1F1F1F" }} />
          </View>
        </View>
      </View>

      {/* Content */}
      <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
        <Text style={{ color: titleColor, fontSize: 24, fontWeight: "800", marginBottom: 8 }}>Choose your Gender</Text>
        <Text style={{ color: subtitleColor, fontSize: 12 }}>This will be used to calibrate your custom plan.</Text>

        <View style={{ marginTop: 24, gap: 14 }}>
          {(
            [
              { key: "male", label: "Male" },
              { key: "female", label: "Female" },
              { key: "other", label: "Other" },
            ] as { key: Exclude<Gender, null>; label: string }[]
          ).map((opt) => {
            const selected = gender === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                onPress={() => setGender(opt.key)}
                style={{
                  height: 48,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: selected ? activeBtnBg : inactiveBtnBg,
                }}
              >
                <Text style={{ color: selected ? activeText : inactiveText, fontWeight: "700" }}>{opt.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Sticky footer continue */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12 }}>
        <View style={{ backgroundColor: "#D9D9D9", borderRadius: 16, padding: 12 }}>
          <TouchableOpacity
            disabled={!gender}
            onPress={() => {
              // Next screen will read stored state later; for now, just proceed
              router.push({ pathname: "/onboarding" });
            }}
            style={{
              backgroundColor: "#2D2F31",
              opacity: gender ? 1 : 0.6,
              borderRadius: 999,
              paddingVertical: 14,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontWeight: "800" }}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

