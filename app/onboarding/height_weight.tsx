import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { FlatList, SafeAreaView, Text, TouchableOpacity, View } from "react-native";

type System = "imperial" | "metric";

function OnboardingHeightWeight() {
  const router = useRouter();

  // Progress
  const totalSteps = 20;
  const stepIndex = 5;
  const progressPct = useMemo(() => Math.max(5, Math.min(100, (stepIndex / totalSteps) * 100)), [stepIndex, totalSteps]);

  // UI tokens
  const bg = "#E0E0E0";
  const titleColor = "#1E1E1E";
  const subtitleColor = "#7A7A7A";
  const primary = "#4F46E5";

  // Wheel config
  const ITEM_HEIGHT = 44;
  const VISIBLE = 3; // center row + one above/below

  // Units
  const [system, setSystem] = useState<System>("imperial");

  // Imperial sources
  const feet = useMemo(() => Array.from({ length: 8 }, (_, i) => String(i + 1) + " ft"), []); // 1..8 ft
  const inches = useMemo(() => Array.from({ length: 12 }, (_, i) => String(i) + " in"), []); // 0..11 in
  const pounds = useMemo(() => Array.from({ length: 221 }, (_, i) => String(i + 80) + " lb"), []); // 80..300 lb

  // Metric sources
  const centimeters = useMemo(() => Array.from({ length: 101 }, (_, i) => String(i + 120) + " cm"), []); // 120..220
  const kilograms = useMemo(() => Array.from({ length: 171 }, (_, i) => String(i + 30) + " kg"), []); // 30..200

  // Selected indexes
  const [ftIdx, setFtIdx] = useState(1); // default 2 ft
  const [inIdx, setInIdx] = useState(6); // 6 in
  const [lbIdx, setLbIdx] = useState(70); // 150 lb
  const [cmIdx, setCmIdx] = useState(55); // 175 cm
  const [kgIdx, setKgIdx] = useState(50); // 80 kg

  // Refs
  const refFt = useRef<FlatList<string>>(null);
  const refIn = useRef<FlatList<string>>(null);
  const refLb = useRef<FlatList<string>>(null);
  const refCm = useRef<FlatList<string>>(null);
  const refKg = useRef<FlatList<string>>(null);

  useEffect(() => {
    // position lists on mount
    refFt.current?.scrollToOffset({ offset: ftIdx * ITEM_HEIGHT, animated: false });
    refIn.current?.scrollToOffset({ offset: inIdx * ITEM_HEIGHT, animated: false });
    refLb.current?.scrollToOffset({ offset: lbIdx * ITEM_HEIGHT, animated: false });
    refCm.current?.scrollToOffset({ offset: cmIdx * ITEM_HEIGHT, animated: false });
    refKg.current?.scrollToOffset({ offset: kgIdx * ITEM_HEIGHT, animated: false });
  }, []);

  const title = "Height & weight";
  const sub = "This will be used to predict your height potential & create your custom plan.";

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
        <Text style={{ color: titleColor, fontSize: 34, fontWeight: "900" }}>{title}</Text>
        <Text style={{ color: subtitleColor, fontSize: 14, marginTop: 8 }}>{sub}</Text>
      </View>

      {/* Wheels */}
      <View style={{ flex: 1, justifyContent: "center" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginBottom: 8 }}>
          <Text style={{ color: titleColor, fontSize: 18, fontWeight: "900" }}>Height</Text>
          <Text style={{ color: titleColor, fontSize: 18, fontWeight: "900" }}>Weight</Text>
        </View>

        {/* Selection window overlay */}
        <View style={{ position: "absolute", top: "50%", marginTop: -ITEM_HEIGHT / 2, left: 24, right: 24 }}>
          <View style={{ height: ITEM_HEIGHT, justifyContent: "space-between" }}>
            <View style={{ height: 1, backgroundColor: "#BDBDBD" }} />
            <View style={{ height: 1, backgroundColor: "#BDBDBD" }} />
          </View>
        </View>

        {system === "imperial" ? (
          <View style={{ flexDirection: "row", justifyContent: "space-around", alignItems: "center" }}>
            {/* Height ft/in */}
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Wheel data={feet} selectedIndex={ftIdx} onChange={setFtIdx} itemHeight={ITEM_HEIGHT} width={90} />
              <Wheel data={inches} selectedIndex={inIdx} onChange={setInIdx} itemHeight={ITEM_HEIGHT} width={90} />
            </View>
            {/* Weight lb */}
            <Wheel data={pounds} selectedIndex={lbIdx} onChange={setLbIdx} itemHeight={ITEM_HEIGHT} width={110} />
          </View>
        ) : (
          <View style={{ flexDirection: "row", justifyContent: "space-around", alignItems: "center" }}>
            {/* Height cm */}
            <Wheel data={centimeters} selectedIndex={cmIdx} onChange={setCmIdx} itemHeight={ITEM_HEIGHT} width={120} />
            {/* Weight kg */}
            <Wheel data={kilograms} selectedIndex={kgIdx} onChange={setKgIdx} itemHeight={ITEM_HEIGHT} width={110} />
          </View>
        )}

        {/* Unit toggle */}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 18, paddingVertical: 16 }}>
          <Text style={{ color: system === "imperial" ? titleColor : subtitleColor, fontWeight: "900", fontSize: 16 }}>Imperial</Text>
          <TouchableOpacity
            onPress={() => setSystem(system === "imperial" ? "metric" : "imperial")}
            style={{ width: 44, height: 24, borderRadius: 12, backgroundColor: "#CFCFCF", padding: 2, justifyContent: "center" }}
          >
            <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: primary, alignSelf: system === "imperial" ? "flex-start" : "flex-end" }} />
          </TouchableOpacity>
          <Text style={{ color: system === "metric" ? titleColor : subtitleColor, fontWeight: "900", fontSize: 16 }}>Metric</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12 }}>
        <View style={{ backgroundColor: "#D9D9D9", borderRadius: 16, padding: 12 }}>
          <TouchableOpacity
            onPress={() => router.push("/onboarding/next")}
            style={{
              backgroundColor: "#2D2F31",
              borderRadius: 999,
              paddingVertical: 16,
              alignItems: "center",
              opacity: 1,
            }}
            activeOpacity={0.8}
          >
            <Text style={{ color: "#FFFFFF", fontWeight: "900", fontSize: 16 }}>Next</Text>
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

type WheelProps = { data: string[]; selectedIndex: number; onChange: (i: number) => void; itemHeight: number; width: number };
function Wheel({ data, selectedIndex, onChange, itemHeight, width }: WheelProps) {
  const [offsetY, setOffsetY] = useState(0);
  const ref = useRef<FlatList<string>>(null);
  const getItemLayout = (_: any, index: number) => ({ length: itemHeight, offset: itemHeight * index, index });
  useEffect(() => {
    ref.current?.scrollToOffset({ offset: selectedIndex * itemHeight, animated: false });
  }, []);
  const onMomentumEnd = (ev: any) => {
    const y = ev.nativeEvent.contentOffset.y;
    const idx = Math.round(y / itemHeight);
    ref.current?.scrollToOffset({ offset: idx * itemHeight, animated: true });
    onChange(Math.max(0, Math.min(data.length - 1, idx)));
  };
  const renderItem = ({ item, index }: { item: string; index: number }) => {
    const centerIndex = offsetY / itemHeight;
    const dist = Math.abs(index - centerIndex);
    const scale = 1 + Math.max(0, 0.24 - Math.min(2, dist) * 0.12);
    const opacity = 1 - Math.min(0.7, Math.min(2, dist) * 0.35);
    const color = dist < 0.5 ? "#1E1E1E" : "#4A4A4A";
    const fontWeightStr = dist < 0.5 ? "900" : "700";
    return (
      <View style={{ height: itemHeight, justifyContent: "center", paddingHorizontal: 12 }}>
        <Text style={{ fontSize: 16 * scale, opacity, color, fontWeight: fontWeightStr }}>{item}</Text>
      </View>
    );
  };
  const VISIBLE = 3;
  return (
    <View style={{ height: itemHeight * VISIBLE, width, overflow: "hidden" }}>
      <FlatList
        ref={ref}
        data={data}
        keyExtractor={(it, i) => it + String(i)}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
        snapToInterval={itemHeight}
        decelerationRate="fast"
        onScroll={(ev) => setOffsetY(ev.nativeEvent.contentOffset.y)}
        onMomentumScrollEnd={onMomentumEnd}
        initialScrollIndex={selectedIndex}
      />
    </View>
  );
}
export default OnboardingHeightWeight;