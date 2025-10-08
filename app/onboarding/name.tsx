import { useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import { Animated, InteractionManager, SafeAreaView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function OnboardingName() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [greet, setGreet] = useState(false);
  const fade = useRef(new Animated.Value(0)).current;

  const totalSteps = 20;
  const stepIndex = 2; // Name screen is step 2
  const progressPct = useMemo(() => Math.max(5, Math.min(100, (stepIndex / totalSteps) * 100)), [stepIndex, totalSteps]);

  // UI tokens aligned to mock style
  const bg = "#E0E0E0";
  const titleColor = "#1E1E1E";
  const subtitleColor = "#7A7A7A";

  const startGreet = () => {
    setGreet(true);
    fade.setValue(0);
    Animated.timing(fade, { toValue: 1, duration: 350, useNativeDriver: true }).start(() => {
      setTimeout(() => {
        InteractionManager.runAfterInteractions(() => {
          router.push("/onboarding/age");
        });
      }, 500);
    });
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
        <Text style={{ color: titleColor, fontSize: 34, fontWeight: "900", letterSpacing: 0.2 }}>What should we call you ?👋</Text>
        <Text style={{ color: subtitleColor, fontSize: 14, marginTop: 8 }}>This helps personalize your plan.</Text>
      </View>

      {/* Content */}
      <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: "center" }}>
        <View>
          <Text style={{ color: titleColor, fontSize: 18, fontWeight: "800", marginBottom: 12 }}>What’s your name?</Text>
          <View style={{ backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: "#D6D6D6", paddingHorizontal: 16, paddingVertical: 4 }}>
            <TextInput
              placeholder="Your name"
              placeholderTextColor="#9A9A9A"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              style={{ color: "#1E1E1E", fontSize: 18, paddingVertical: 12 }}
              returnKeyType="done"
            />
          </View>

          {greet && (
            <Animated.Text style={{ opacity: fade, marginTop: 12, color: "#1E1E1E", fontWeight: "900", fontSize: 18 }}>
              Nice to meet you, {name}!
            </Animated.Text>
          )}
        </View>
      </View>

      {/* Footer CTA */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12 }}>
        <View style={{ backgroundColor: "#D9D9D9", borderRadius: 16, padding: 12 }}>
          <TouchableOpacity
            disabled={!name.trim()}
            onPress={() => startGreet()}
            style={{
              backgroundColor: "#2D2F31",
              opacity: name.trim() ? 1 : 0.6,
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


