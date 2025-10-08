// import { BlurView } from "expo-blur"; // Removed due to missing module
import { useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import { Dimensions, Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { theme } from "./theme";

type Locale = "en" | "es";

type LangOption = { code: Locale | "pt" | "fr" | "de" | "it" | "hi"; label: string; short: string; flag: string };
const LANGS: LangOption[] = [
  { code: "en", label: "English", short: "EN", flag: "🇺🇸" },
  { code: "es", label: "Español", short: "ES", flag: "🇪🇸" },
  { code: "pt", label: "Português", short: "PT", flag: "🇧🇷" },
  { code: "fr", label: "Français", short: "FR", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", short: "DE", flag: "🇩🇪" },
  { code: "it", label: "Italiano", short: "IT", flag: "🇮🇹" },
  { code: "hi", label: "Hindi", short: "HI", flag: "🇮🇳" },
];

const copy: Record<Locale, { headline: string; cta: string; loginHint: string; signIn: string }[]> = {
  en: [
    { headline: "Reach Your MAX\nPotential Height", cta: "Get Started", loginHint: "Already have an account?", signIn: "Sign in" },
    { headline: "Daily Routines\nBacked by Science", cta: "Get Started", loginHint: "Already have an account?", signIn: "Sign in" },
    { headline: "Track Sleep &\nSee Your Progress", cta: "Get Started", loginHint: "Already have an account?", signIn: "Sign in" },
  ],
  es: [
    { headline: "Alcanza tu altura\nmáxima", cta: "Comenzar", loginHint: "¿Ya tienes cuenta?", signIn: "Iniciar sesión" },
    { headline: "Rutinas diarias\ncon base científica", cta: "Comenzar", loginHint: "¿Ya tienes cuenta?", signIn: "Iniciar sesión" },
    { headline: "Controla el sueño y\nve tu progreso", cta: "Comenzar", loginHint: "¿Ya tienes cuenta?", signIn: "Iniciar sesión" },
  ],
};

const slides = [
  { key: "one", image: require("../assets/images/welcome_showing.png") },
  { key: "two", image: require("../assets/images/welcome_showing.png") },
  { key: "three", image: require("../assets/images/welcome_showing.png") },
];

export default function Index() {
  const [locale] = useState<Locale>("en"); // keep copy in English for now
  const [active, setActive] = useState(0);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<LangOption>(LANGS[0]);
  const router = useRouter();
  const scrollRef = useRef<ScrollView | null>(null);

  const strings = useMemo(() => copy["en"][active], [active]);

  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  // Bright mode overrides to match provided mock
  const bg = "#FFF"// medium gray background
  const headlineColor = "#333333"; // dark gray text
  const ctaBg = "#2D2F31";//ar-black button
  const dotActive = "#6B6B6B"; // darker gray
  const dotInactive = "#C0C0C0"; // lighter gray

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg, position: "relative" }}>
      {/* Top bar */}
      <View style={{ paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.md, alignItems: "flex-end" }}>
        <TouchableOpacity
          accessibilityLabel="Change language"
          onPress={() => setLangOpen((o) => !o)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#ECECEC",
            borderWidth: 1,
            borderColor: "#D5D5D5",
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            borderRadius: theme.radii.button,
          }}
        >
          <Text style={{ fontSize: 12 }}>{selectedLang.flag}</Text>
          <Text style={{ color: headlineColor, fontSize: 12, marginLeft: 6 }}>{selectedLang.short}</Text>
        </TouchableOpacity>
      </View>

      {/* Language selection modal */}
      {langOpen && (
        <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 50, justifyContent: "center", alignItems: "center" }}>
          {/* Backdrop with blur */}
          {/* Removed BlurView due to missing import or definition */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setLangOpen(false)}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.25)" }}
          />

          {/* Auto-sized modal panel */}
          <View
            style={{
              width: Math.min(screenWidth - theme.spacing.xl * 2, 560),
              backgroundColor: "#FFFFFF",
              borderRadius: 20,
              padding: 20,
              shadowColor: "#000",
              shadowOpacity: 0.2,
              shadowRadius: 20,
              shadowOffset: { width: 0, height: 10 },
              elevation: 16,
            }}
          >
            {/* Header */}
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <Text style={{ fontSize: 22, fontWeight: "800", color: "#1F1F1F" }}>Choose Language</Text>
              <TouchableOpacity onPress={() => setLangOpen(false)}
                style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: "#F2F2F2", alignItems: "center", justifyContent: "center" }}>
                <Text style={{ fontSize: 16, color: "#222" }}>×</Text>
              </TouchableOpacity>
            </View>

            {/* Language list (no extra empty space) */}
            <View style={{ gap: 12 }}>
              {LANGS.map((opt) => {
                const selected = selectedLang.code === opt.code;
                return (
                  <TouchableOpacity
                    key={opt.code}
                    onPress={() => {
                      setSelectedLang(opt);
                      setLangOpen(false);
                    }}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingHorizontal: 16,
                      paddingVertical: 16,
                      borderRadius: 16,
                      backgroundColor: selected ? "#1F1F23" : "#F8F8F8",
                    }}
                  >
                    <Text style={{ marginRight: 12 }}>{opt.flag}</Text>
                    <Text style={{ color: selected ? "#FFFFFF" : "#222", fontSize: 16, fontWeight: selected ? "700" : "600" }}>{opt.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      )}

      {/* Carousel: image + headline scroll only */}
      <View style={{ flex: 1, justifyContent: "center", paddingBottom: theme.spacing.sm }}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width);
            if (index !== active) setActive(index);
          }}
          scrollEventThrottle={16}
        >
          {slides.map((s, idx) => (
            <View key={s.key} style={{ width: screenWidth, alignItems: "center" }}>
              <Image
                source={s.image}
                resizeMode="cover"
                style={{
                  width: Math.min(screenWidth - theme.spacing.xl * 2, 360),
                  height: Math.min(screenHeight * 0.6, 500),
                  borderRadius: 30,
                }}
              />

              {/* Headline */}
              <Text
                style={{
                  color: headlineColor,
                  fontSize: 32,
                  fontWeight: "900",
                  textAlign: "center",
                  marginTop: theme.spacing.lg,
                }}
              >
                {copy[locale][idx].headline}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Pagination indicators (fixed under headline, above CTA) */}
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, marginBottom: theme.spacing.md }}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i === 1 ? dotInactive : dotActive,
            }}
          />
        ))}
      </View>

      {/* Footer CTA */}
      <View style={{ paddingHorizontal: theme.spacing.xl, paddingBottom: theme.spacing.xl }}>
        <TouchableOpacity
          onPress={() => router.push("/onboarding/gender")}
          style={{
            backgroundColor: ctaBg,
            borderRadius: theme.radii.button,
            paddingVertical: theme.spacing.lg,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 16 }}>{strings.cta}</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: theme.spacing.md }}>
          <Text style={{ color: "#4F4F4F", fontSize: 13 }}>{strings.loginHint} </Text>
          <Text style={{ color: headlineColor, fontSize: 13, fontWeight: "700" }}>{strings.signIn}</Text>
        </View>

        {/* Dev: Open Sitemap */}
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: theme.spacing.lg }}>
          <TouchableOpacity onPress={() => router.push("/_sitemap")}
            style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: "#ECECEC", borderWidth: 1, borderColor: "#D5D5D5" }}>
            <Text style={{ color: "#1F1F1F", fontSize: 12, fontWeight: "700" }}>Open Sitemap</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
