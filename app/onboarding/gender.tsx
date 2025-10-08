import { useRouter } from "expo-router";
import React, { useState } from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

type Gender = "male" | "female" | "other" | null;

export default function OnboardingGender() {
  const router = useRouter();
  const [gender, setGender] = useState<Gender>(null);

  // UI tokens tuned to your mock
  const bg = "#E0E0E0";
  const titleColor = "#1E1E1E";
  const subtitleColor = "#7A7A7A";
  const activeBtnBg = "#242424";
  const inactiveBtnBg = "#F7EDED";
  const activeText = "#FFFFFF";
  const inactiveText = "#1F1F1F";

  const progress = 0.04; // step 1

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      {/* Header area positioned slightly lower than top edge */}
      <View style={{ paddingHorizontal: 20, paddingTop: 28 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={{ paddingHorizontal: 10, paddingVertical: 8, borderRadius: 14 }}
          >
            <Text style={{ fontSize: 28, fontWeight: "900", color: "#1E1E1E" }}>‹</Text>
          </TouchableOpacity>
          <View style={{ flex: 1, marginLeft: 16, height: 12, borderRadius: 8, backgroundColor: "#DADADA", overflow: "hidden" }}>
            <View style={{ width: `${Math.max(4, Math.min(100, progress * 100))}%`, height: "100%", backgroundColor: "#2B2B2B" }} />
          </View>
        </View>
      </View>

      {/* Title and subtitle placed under header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 20 }}>
        <Text style={{ color: titleColor, fontSize: 34, fontWeight: "900", letterSpacing: 0.2 }}>Choose your gender</Text>
        <Text style={{ color: subtitleColor, fontSize: 14, marginTop: 8 }}>This will be used to calibrate your custom plan.</Text>
      </View>

      {/* Main content: options remain centered vertically within remaining space */}
      <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: "center" }}>
        <View style={{ gap: 16 }}>
          {(
            [
              { key: "male", label: "Male", icon: "👨" },
              { key: "female", label: "Female", icon: "👩" },
              { key: "other", label: "Other", icon: "⚧️" },
            ] as { key: Exclude<Gender, null>; label: string; icon: string }[]
          ).map((opt) => {
            const selected = gender === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                onPress={() => setGender(opt.key)}
                style={{
                  height: 68,
                  borderRadius: 18,
                  paddingHorizontal: 16,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  backgroundColor: selected ? activeBtnBg : inactiveBtnBg,
                }}
              >
                <Text style={{ fontSize: 22, marginRight: 4 }}>{opt.icon}</Text>
                <Text style={{ color: selected ? activeText : inactiveText, fontWeight: "900", fontSize: 20 }}>{opt.label}</Text>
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
              // proceed to the Name step
              router.push("/onboarding/name");
            }}
            style={{
              backgroundColor: "#2D2F31",
              opacity: gender ? 1 : 0.6,
              borderRadius: 999,
              paddingVertical: 16,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontWeight: "900", fontSize: 16 }}>Continue</Text>
          </TouchableOpacity>
          {/* Dev: Open Sitemap */}
          <View style={{ alignItems: "center", marginTop: 10 }}>
            <TouchableOpacity onPress={() => router.push("/_sitemap")} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: "#ECECEC", borderWidth: 1, borderColor: "#D5D5D5" }}>
              <Text style={{ color: "#1F1F1F", fontSize: 12, fontWeight: "700" }}>Open Sitemap</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}


