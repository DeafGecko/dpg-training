import { router } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import rawData from "../../data/Translation_camp.json";
import ContentPanel from "../components/ContentPanel";
import Sidebar, { ALL_TOPICS } from "../components/Sidebar";
import TopBar from "../components/TopBar";
import { useThemeManager } from "../hooks/use-theme";
import { useViewPreferences } from "../hooks/use-view-preferences";
import { clearAuthSession, getAuthSession } from "../utils/authSession";

const normalizeKey = (v: string) => v.replace(/[“”„‘’']/g, "").trim();

function getUnlockedTopics(accessKey: string) {
  const unlockedIds = new Set<string>();
  (rawData as any[]).forEach((story) => {
    const raw = story["access-keys"];
    if (!raw) return;
    const keys = raw.split(",").map(normalizeKey).filter(Boolean);
    if (keys.includes(accessKey)) unlockedIds.add(story.theme_id);
  });
  return ALL_TOPICS.filter((t) => unlockedIds.has(t.id));
}

function hasAnyMedia(story: any) {
  return [
    story?.storyboard_videos,
    story?.sign_roots_videos,
    story?.exegesis_slides,
    story?.["lexicon-color"],
  ].some((value) => typeof value === "string" && value.trim().length > 0);
}

function getDefaultStory(stories: any[]) {
  return stories.find((story) => hasAnyMedia(story)) ?? stories[0] ?? null;
}

const MOBILE_BREAKPOINT = 768;
const DRAWER_WIDTH = 260;

export default function Training() {
  const [authed, setAuthed] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const { colors, theme, setTheme } = useThemeManager();
  const { prefs: viewPrefs, setPref: setViewPref } = useViewPreferences();
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [activeStory, setActiveStory] = useState<any>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const { width, height } = useWindowDimensions();

  const isMobile = width < MOBILE_BREAKPOINT;
  const isLandscape = width > height;

  useEffect(() => {
    const session = getAuthSession();
    if (!session.auth) {
      setAuthed(false);
      setAuthChecked(true);
      router.replace("/login");
      return;
    }

    setAuthed(true);
    setAuthChecked(true);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      slideAnim.setValue(-DRAWER_WIDTH);
      setDrawerOpen(false);
      setDrawerMounted(false);
    }
  }, [isMobile]);

  const accessKey = getAuthSession().accessKey;
  const unlockedTopics = getUnlockedTopics(accessKey);
  const topicStories = useMemo(
    () =>
      activeTopic ? rawData.filter((s: any) => s.theme_id === activeTopic) : [],
    [activeTopic],
  );

  useEffect(() => {
    if (!activeTopic && unlockedTopics.length > 0) {
      setActiveTopic(unlockedTopics[0].id);
    }
  }, [activeTopic, unlockedTopics]);

  useEffect(() => {
    if (!activeTopic) return;
    if (activeStory?.theme_id === activeTopic) return;

    setActiveStory(getDefaultStory(topicStories));
  }, [activeTopic, activeStory?.theme_id, topicStories]);

  if (!authChecked) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]} />
    );
  }

  if (!authed) {
    return null;
  }

  const openDrawer = () => {
    setDrawerMounted(true);
    setDrawerOpen(true);
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: false,
      bounciness: 0,
      speed: 20,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -DRAWER_WIDTH,
      duration: 200,
      useNativeDriver: false,
    }).start(() => {
      setDrawerOpen(false);
      setDrawerMounted(false);
    });
  };

  const handleTopicSelect = (topicId: string) => {
    setActiveTopic(topicId);
    if (isMobile) closeDrawer();
  };

  const handleLogout = () => {
    clearAuthSession();
    router.replace("/login");
  };

  const sidebar = (
    <Sidebar
      topics={unlockedTopics}
      activeTopic={activeTopic}
      onTopicSelect={handleTopicSelect}
      colors={colors}
      theme={theme}
      onThemeChange={setTheme}
      viewPrefs={viewPrefs}
      onViewPrefChange={setViewPref}
      onClose={isMobile ? closeDrawer : undefined}
      onLogout={handleLogout}
    />
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Desktop: inline sidebar */}
      {!isMobile && sidebar}

      {/* Mobile: left-to-right slide drawer */}
      {isMobile && drawerMounted && (
        <Modal
          visible={drawerOpen}
          transparent
          animationType="none"
          onRequestClose={closeDrawer}
        >
          <View style={styles.drawerOverlay}>
            {/* Dim backdrop */}
            <Pressable style={StyleSheet.absoluteFill} onPress={closeDrawer} />
            {/* Sliding panel */}
            <Animated.View
              style={[
                styles.drawerSheet,
                { height, transform: [{ translateX: slideAnim }] },
              ]}
            >
              {sidebar}
            </Animated.View>
          </View>
        </Modal>
      )}

      {/* Main content area */}
      <View style={styles.main}>
        {!(isMobile && isLandscape) && (
          <TopBar
            stories={topicStories}
            onStorySelect={setActiveStory}
            activeStory={activeStory}
            colors={colors}
            theme={theme}
            onHamburgerPress={isMobile ? openDrawer : undefined}
          />
        )}
        <ContentPanel
          story={activeStory}
          colors={colors}
          theme={theme}
          viewPrefs={viewPrefs}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: "row",
  },
  main: {
    flex: 1,
    flexDirection: "column",
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  drawerSheet: {
    width: DRAWER_WIDTH,
    overflow: "hidden",
    zIndex: 10,
  },
});
