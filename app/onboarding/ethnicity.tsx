import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingEthnicity() {
  const router = useRouter();
  const [value, setValue] = useState<string | null>(null);

  // Progress config
  const totalSteps = 20;
  const stepIndex = 4; // this screen order
  const progressPct = useMemo(() => Math.max(5, Math.min(100, (stepIndex / totalSteps) * 100)), [stepIndex, totalSteps]);

  // UI tokens
  const bg = "#E0E0E0";
  const titleColor = "#1E1E1E";
  const subtitleColor = "#7A7A7A";
  const activeBg = "#2B2B2B";
  const inactiveBg = "#FFFFFF";
  const activeText = "#FFFFFF";
  const inactiveText = "#1E1E1E";
  const border = "#D0D0D0";

  const options = [
    { key: "asian", label: "Asian" },
    { key: "african", label: "African" },
    { key: "caucasian", label: "Caucasian" },
    { key: "mixed", label: "Mixed" },
    { key: "other", label: "Other" },
  ];

  const onContinue = () => {
    router.push("/onboarding/height_weight");
  };

  const onSkip = () => {
    router.push("/onboarding/name");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      {/* Header */}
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
            <View style={{ width: `${progressPct}%`, height: "100%", backgroundColor: "#2B2B2B" }} />
          </View>
        </View>
      </View>

      {/* Title */}
      <View style={{ paddingHorizontal: 24, paddingTop: 20 }}>
        <Text style={{ color: titleColor, fontSize: 30, fontWeight: "900" }}>What’s your ethnicity?</Text>
        <Text style={{ color: subtitleColor, fontSize: 14, marginTop: 6 }}>Different body types respond differently to routines.</Text>
      </View>

      {/* Full-width option list (similar to Gender screen) */}
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 24 }}>
        <View style={{ gap: 14 }}>
          {options.map((opt) => {
            const selected = value === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                onPress={() => setValue(opt.key)}
                style={{
                  height: 64,
                  borderRadius: 18,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: selected ? activeBg : inactiveBg,
                  borderWidth: selected ? 0 : 1,
                  borderColor: border,
                }}
              >
                <Text style={{ color: selected ? activeText : inactiveText, fontWeight: "900", fontSize: 18 }}>{opt.label}</Text>
              </TouchableOpacity>
            );
          })}
          {/* Inline Skip link directly under options */}
          <View style={{ alignItems: "center", marginTop: 6 }}>
            <TouchableOpacity onPress={onSkip}>
              <Text style={{ color: "#1E1E1E", fontWeight: "900", fontSize: 16 }}>Skip  ›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Footer: Continue + Skip link */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12 }}>
        <View style={{ backgroundColor: "#D9D9D9", borderRadius: 16, padding: 12 }}>
          <TouchableOpacity
            disabled={!value}
            onPress={onContinue}
            style={{ backgroundColor: "#2D2F31", borderRadius: 999, paddingVertical: 16, alignItems: "center", opacity: value ? 1 : 0.6 }}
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


