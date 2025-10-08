import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { FlatList, SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingAge() {
  const router = useRouter();
  const totalSteps = 20; // total onboarding screens
  const stepIndex = 3; // this is step 3

  // UI tokens
  const bg = "#E0E0E0";
  const titleColor = "#1E1E1E";
  const subtitleColor = "#7A7A7A";

  // DOB Roller config
  const ITEM_HEIGHT = 44; // bigger rows for readability
  const VISIBLE_COUNT = 3; // show one above and one below
  const months = [
    "January","February","March","April","May","June","July","August","September","October","November","December"
  ];
  const years = useMemo(() => {
    const now = new Date().getFullYear();
    return Array.from({ length: 100 }, (_, i) => String(now - i));
  }, []);

  // Selected indices
  const [mIndex, setMIndex] = useState(0);
  const [yIndex, setYIndex] = useState(0);
  const [dIndex, setDIndex] = useState(0);

  // Dynamic days based on month/year
  const daysInMonth = (monthIdx: number, yearNum: number) => {
    const thirty = [3,5,8,10]; // Apr, Jun, Sep, Nov (0-based)
    if (monthIdx === 1) { // Feb
      const y = yearNum;
      const leap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
      return leap ? 29 : 28;
    }
    return thirty.includes(monthIdx) ? 30 : 31;
  };
  const dayOptions = useMemo(() => {
    const yearNum = Number(years[yIndex]);
    const dim = daysInMonth(mIndex, isNaN(yearNum) ? new Date().getFullYear() : yearNum);
    const list = Array.from({ length: dim }, (_, i) => String(i + 1));
    if (dIndex > list.length - 1) setDIndex(list.length - 1);
    return list;
  }, [mIndex, yIndex, years]);

  // Progress percent
  const progressPct = useMemo(() => Math.max(5, Math.min(100, (stepIndex / totalSteps) * 100)), [stepIndex, totalSteps]);

  // Derived: current selected date and age
  const selectedYear = useMemo(() => Number(years[yIndex]) || new Date().getFullYear(), [yIndex, years]);
  const selectedMonth = useMemo(() => mIndex + 1, [mIndex]);
  const selectedDay = useMemo(() => Math.min(dIndex + 1, dayOptions.length), [dIndex, dayOptions.length]);
  const selectedDate = useMemo(() => new Date(selectedYear, selectedMonth - 1, selectedDay), [selectedYear, selectedMonth, selectedDay]);
  const computedAge = useMemo(() => {
    const today = new Date();
    let age = today.getFullYear() - selectedDate.getFullYear();
    const hasHadBirthday = (today.getMonth() > selectedDate.getMonth()) || (today.getMonth() === selectedDate.getMonth() && today.getDate() >= selectedDate.getDate());
    if (!hasHadBirthday) age -= 1;
    return Math.max(0, Math.min(130, age));
  }, [selectedDate]);

  // Refs to lists
  const monthRef = useRef<FlatList<string>>(null);
  const dayRef = useRef<FlatList<string>>(null);
  const yearRef = useRef<FlatList<string>>(null);

  // Snap helpers
  const snapToIndex = (ref: React.RefObject<FlatList<string>>, index: number) => {
    ref.current?.scrollToOffset({ offset: index * ITEM_HEIGHT, animated: true });
  };

  useEffect(() => {
    // ensure lists are positioned at selected indices on mount/update
    snapToIndex(monthRef, mIndex);
    snapToIndex(dayRef, dIndex);
    snapToIndex(yearRef, yIndex);
  }, []);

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
      <View style={{ paddingHorizontal: 24, paddingTop: 20, alignItems: "center" }}>
        <Text style={{ color: titleColor, fontSize: 34, fontWeight: "900" }}>What’s your Date of Birth?</Text>
        <Text style={{ color: subtitleColor, fontSize: 14, marginTop: 8 }}>Age affects growth potential and metabolism.</Text>
      </View>

      {/* Date Roller */}
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 8 }}>
        {/* Selection window */}
        <View style={{ position: "absolute", top: "50%", marginTop: -ITEM_HEIGHT / 2, height: ITEM_HEIGHT, width: "100%", alignItems: "center" }}>
          <View style={{ width: "86%", height: 1, backgroundColor: "#BDBDBD" }} />
          <View style={{ flex: 1 }} />
          <View style={{ width: "86%", height: 1, backgroundColor: "#BDBDBD" }} />
        </View>

        <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
          {/* Month */}
          <Wheel
            data={months}
            selectedIndex={mIndex}
            onChange={(i) => setMIndex(i)}
            itemHeight={ITEM_HEIGHT}
            refList={monthRef}
            labelAlign="right"
            columnWidth={160}
          />
          {/* Day */}
          <Wheel
            data={dayOptions}
            selectedIndex={dIndex}
            onChange={(i) => setDIndex(i)}
            itemHeight={ITEM_HEIGHT}
            refList={dayRef}
            labelAlign="center"
            columnWidth={80}
          />
          {/* Year */}
          <Wheel
            data={years}
            selectedIndex={yIndex}
            onChange={(i) => setYIndex(i)}
            itemHeight={ITEM_HEIGHT}
            refList={yearRef}
            labelAlign="left"
            columnWidth={110}
          />
        </View>

        {/* Output panel */}
        <View style={{ marginTop: 24, alignItems: "center" }}>
          <View style={{ backgroundColor: "#FFFFFF", paddingVertical: 12, paddingHorizontal: 18, borderRadius: 16, borderWidth: 1, borderColor: "#D0D0D0", shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3 }}>
            <Text style={{ fontSize: 18, fontWeight: "900", color: "#1E1E1E", letterSpacing: 0.5 }}>
              {String(selectedMonth).padStart(2, "0")} / {String(selectedDay).padStart(2, "0")} / {selectedYear}
            </Text>
          </View>
          <Text style={{ marginTop: 8, fontSize: 16, fontWeight: "800", color: "#1E1E1E" }}>Your age: {computedAge}</Text>
        </View>
      </View>

      {/* Footer CTA */}
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12 }}>
        <View style={{ backgroundColor: "#D9D9D9", borderRadius: 16, padding: 12 }}>
          <TouchableOpacity
            onPress={() => router.push("/onboarding/ethnicity")}
            style={{ backgroundColor: "#2D2F31", borderRadius: 999, paddingVertical: 16, alignItems: "center" }}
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

// Wheel component: FlatList with snap and scale/opacity by distance to center
type WheelProps = {
  data: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
  itemHeight: number;
  refList: React.RefObject<FlatList<string>>;
  labelAlign?: "left" | "center" | "right";
  columnWidth?: number;
};

function Wheel({ data, selectedIndex, onChange, itemHeight, refList, labelAlign = "center", columnWidth = 110 }: WheelProps) {
  const [offsetY, setOffsetY] = useState(0);
  const getItemLayout = (_: any, index: number) => ({ length: itemHeight, offset: itemHeight * index, index });

  const onMomentumEnd = (ev: any) => {
    const y = ev.nativeEvent.contentOffset.y;
    const index = Math.round(y / itemHeight);
    refList.current?.scrollToOffset({ offset: index * itemHeight, animated: true });
    onChange(Math.max(0, Math.min(data.length - 1, index)));
  };

  const renderItem = ({ item, index }: { item: string; index: number }) => {
    const centerIndex = offsetY / itemHeight;
    const dist = Math.abs(index - centerIndex);
    const clamped = Math.min(2, dist);
    const scale = 1 + Math.max(0, 0.24 - clamped * 0.12); // bigger at center
    const opacity = 1 - Math.min(0.7, clamped * 0.35); // fade out away from center
    const color = dist < 0.5 ? "#4F46E5" : "#2B2B2B"; // primary at center
    const textAlign = labelAlign;
    return (
      <View style={{ height: itemHeight, justifyContent: "center", paddingHorizontal: 12 }}>
        <Text style={{ fontSize: 16 * scale, fontWeight: dist < 0.5 ? "900" : "700", opacity, color, textAlign }}>{item}</Text>
      </View>
    );
  };

  const VISIBLE = 5;
  return (
    <View style={{ height: itemHeight * VISIBLE, width: columnWidth, overflow: "hidden" }}>
      <FlatList
        ref={refList}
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


