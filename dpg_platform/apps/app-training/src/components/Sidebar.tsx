import { Contrast, LogOut, Moon, Settings, Sun } from "lucide-react-native";
import { useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import DeafPathwayLogo from "../../assets/icons/deafpathway_colorblack.svg";
import DeafPathwayLogoDark from "../../assets/icons/dpg-darkmode.svg";
import DeafPathwayLogoHighContrast from "../../assets/icons/dpg-highcontrast_mode.svg";
import EstherIcon from "../../assets/icons/topics/B-17/17.000.000-000.svg";
import JesusIcon from "../../assets/icons/topics/T-01/555-jesus.svg";
import ChurchIcon from "../../assets/icons/topics/T-02/555-church.svg";
import MissionIcon from "../../assets/icons/topics/T-03/555-mission.svg";
import LukeIcon from "../../assets/icons/topics/B-42/42.000.000-000.svg";
import { ThemeType } from "../hooks/use-theme";
import {
  VIEW_OPTIONS,
  ViewKey,
  ViewPreferences,
} from "../hooks/use-view-preferences";

export const ALL_TOPICS: {
  id: string;
  line1: string;
  line2: string;
  Icon: any;
}[] = [
  { id: "T-01", line1: "Jesus", line2: "Foundation Stories", Icon: JesusIcon },
  {
    id: "T-02",
    line1: "Church",
    line2: "Foundation Stories",
    Icon: ChurchIcon,
  },
  {
    id: "T-03",
    line1: "Mission",
    line2: "Foundation Stories",
    Icon: MissionIcon,
  },
  { id: "B-17", line1: "Esther", line2: "Stories", Icon: EstherIcon },
  { id: "B-42", line1: "Luke", line2: "Stories", Icon: LukeIcon },
];

const THEMES: { key: ThemeType; label: string; Icon: any }[] = [
  { key: "light", label: "Light", Icon: Sun },
  { key: "dark", label: "Dark", Icon: Moon },
  { key: "highContrast", label: "High Contrast", Icon: Contrast },
];

type Topic = { id: string; line1: string; line2: string; Icon: any };

type SidebarProps = {
  topics: Topic[];
  activeTopic: string | null;
  onTopicSelect: (topicId: string) => void;
  colors: any;
  theme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
  viewPrefs: ViewPreferences;
  onViewPrefChange: (key: ViewKey, value: boolean) => void;
  onClose?: () => void;
  onLogout?: () => void;
};

export default function Sidebar({
  topics,
  activeTopic,
  onTopicSelect,
  colors,
  theme,
  onThemeChange,
  viewPrefs,
  onViewPrefChange,
  onClose,
  onLogout,
}: SidebarProps) {
  const [showSettings, setShowSettings] = useState(false);

  const softText =
    theme === "dark"
      ? "#c8c8c8"
      : theme === "highContrast"
        ? "#FFFF00"
        : "#1a3a4a";
  const softSecondary =
    theme === "dark"
      ? "#999999"
      : theme === "highContrast"
        ? "#FFFF00"
        : "#333333";
  const borderColor = theme === "dark" ? "#333333" : colors.backgroundElement;

  return (
    <View
      style={[
        styles.sidebar,
        {
          backgroundColor:
            theme === "dark" ? colors.backgroundElement : colors.background,
          borderRightColor: borderColor,
        },
      ]}
    >
      {/* Header logo */}
      <View style={styles.header}>
        {onClose && (
          <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
            <Text style={[styles.closeBtnText, { color: softSecondary }]}>
              ✕
            </Text>
          </Pressable>
        )}
        {theme === "highContrast" ? (
          <DeafPathwayLogoHighContrast width={180} height={50} />
        ) : theme === "dark" ? (
          <DeafPathwayLogoDark width={180} height={50} />
        ) : (
          <DeafPathwayLogo width={180} height={50} />
        )}
      </View>

      {/* Topic buttons */}
      <ScrollView
        style={styles.topicScroll}
        contentContainerStyle={styles.topicScrollContent}
        showsVerticalScrollIndicator
        nestedScrollEnabled
        directionalLockEnabled
        keyboardShouldPersistTaps="handled"
        alwaysBounceVertical={false}
      >
        {topics.map(({ id, line1, line2, Icon }) => {
          const isActive = activeTopic === id;

          return (
            <Pressable
              key={id}
              onPress={() => onTopicSelect(id)}
              style={styles.topicRow}
            >
              <View
                style={[
                  styles.iconWrapper,
                  isActive && styles.iconWrapperActive,
                  isActive && {
                    borderColor:
                      theme === "highContrast" ? "#FFFF00" : "#b2a426",
                    borderWidth: 4,
                  },
                ]}
              >
                <Icon
                  // Active wrapper is 73x105 with a 4px border: fit inside it.
                  width={isActive ? 65 : 80}
                  height={isActive ? 97 : 100}
                  color={theme === "highContrast" ? "#FFFF00" : undefined}
                />
              </View>
              <Text
                style={[
                  styles.topicTitle,
                  {
                    color:
                      theme === "highContrast"
                        ? "#FFFF00"
                        : theme === "dark"
                          ? "#b2a426"
                          : "#1a3a4a",
                  },
                ]}
              >
                {line1}
              </Text>
              <Text
                style={[
                  styles.topicSubtitle,
                  {
                    color:
                      theme === "highContrast"
                        ? "#FFFF00"
                        : theme === "dark"
                          ? "#FFFFFF"
                          : "#333",
                  },
                ]}
              >
                {line2}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Thin line separating the topics from Settings */}
      <View
        style={[
          styles.settingsDivider,
          {
            backgroundColor:
              theme === "dark"
                ? "#4a4a4a"
                : theme === "highContrast"
                  ? "#FFFF00"
                  : "#c9d1d6",
          },
        ]}
      />

      {/* Settings button at bottom */}
      <Pressable
        style={({ pressed }) => [
          styles.settingsBtn,
          { opacity: pressed ? 0.6 : 1 },
        ]}
        onPress={() => setShowSettings(true)}
      >
        <Settings size={20} color={softSecondary} />
        <Text style={[styles.settingsLabel, { color: softSecondary }]}>
          Settings
        </Text>
      </Pressable>

      {/* Theme picker modal */}
      <Modal visible={showSettings} transparent animationType="fade">
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowSettings(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Display Theme</Text>
            {THEMES.map(({ key, label, Icon: ThemeIcon }) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.themeRow,
                  theme === key && styles.themeRowActive,
                ]}
                onPress={() => {
                  onThemeChange(key);
                  setShowSettings(false);
                }}
              >
                <ThemeIcon
                  size={18}
                  color={theme === key ? "#4a6b7c" : "#555"}
                />
                <Text
                  style={[
                    styles.themeLabel,
                    theme === key && styles.themeLabelActive,
                  ]}
                >
                  {label}
                </Text>
                {theme === key && <Text style={styles.themeCheck}>✓</Text>}
              </TouchableOpacity>
            ))}
            <Text style={[styles.modalTitle, styles.modalSectionTitle]}>
              Show in story view
            </Text>
            {VIEW_OPTIONS.map(({ key, label }) => {
              const on = viewPrefs[key];
              return (
                <TouchableOpacity
                  key={key}
                  style={styles.prefRow}
                  onPress={() => onViewPrefChange(key, !on)}
                  accessibilityRole="switch"
                  accessibilityState={{ checked: on }}
                  aria-checked={on}
                  accessibilityLabel={label}
                >
                  <Text style={[styles.themeLabel, styles.prefLabel]}>
                    {label}
                  </Text>
                  <View style={[styles.toggleTrack, on && styles.toggleTrackOn]}>
                    <View
                      style={[styles.toggleKnob, on && styles.toggleKnobOn]}
                    />
                  </View>
                </TouchableOpacity>
              );
            })}
            {onLogout && (
              <TouchableOpacity
                style={styles.logoutRow}
                onPress={() => {
                  setShowSettings(false);
                  onLogout();
                }}
              >
                <LogOut size={18} color="#c0392b" />
                <Text style={styles.logoutLabel}>Log Out</Text>
              </TouchableOpacity>
            )}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 250,
    height: "100%",
    flexShrink: 0,
    minHeight: 0,
    overflow: "hidden",
    borderRightWidth: 2,
    borderRightColor: "#4a6b7c",
    backgroundColor: "#fff",
  },
  sidebarLogo: {
    width: 174,
    height: 60,
    /* Use 'contain' so it never stretches, even if the container changes */
    resizeMode: "contain",
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  closeBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    padding: 4,
  },
  closeBtnText: {
    fontSize: 18,
    fontWeight: "600",
  },
  headerLogo: {
    width: "80%",
    height: 60,
    alignSelf: "center",
  },
  topicRow: {
    flexDirection: "column",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  topicScroll: {
    flex: 1,
    minHeight: 0,
  },
  topicScrollContent: {
    flexGrow: 1,
    paddingBottom: 12,
  },
  topicRowActive: {},
  iconWrapper: {
    borderWidth: 3,
    borderColor: "transparent",
    borderRadius: 10,
  },

  /* Active topic icon wrapper with border */
  iconWrapperActive: {
    borderColor: "#b2a426", // overridden inline for highContrast
    borderWidth: 4,
    margin: 0,
    padding: 0,
    width: 73,
    height: 105,
    borderRadius: 0,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: "#ffffff", // fills letterbox gaps around the icon
    zIndex: 10,
  },
  topicTitle: {
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 8,
    color: "#1a3a4a",
  },
  topicSubtitle: {
    fontSize: 12,
    fontWeight: "400",
    textAlign: "center",
    marginTop: 2,
    color: "#222222",
  },

  // Settings
  settingsDivider: {
    height: 1,
    marginHorizontal: 24,
  },
  settingsBtn: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  settingsLabel: {
    fontSize: 16,
    color: "#555555",
    fontWeight: "500",
    marginTop: 6,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  modalCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    width: 240,
    alignSelf: "flex-start",
    marginLeft: 10,
  },
  modalTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
    marginBottom: 14,
  },
  modalSectionTitle: {
    marginTop: 14,
    marginBottom: 6,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  prefRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  prefLabel: {
    marginLeft: 0,
  },
  toggleTrack: {
    width: 38,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#ccc",
    padding: 2,
    justifyContent: "center",
  },
  toggleTrackOn: {
    backgroundColor: "#4a6b7c",
  },
  toggleKnob: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#fff",
  },
  toggleKnobOn: {
    alignSelf: "flex-end",
  },
  themeRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  themeRowActive: {
    backgroundColor: "#f0f6f9",
  },
  themeLabel: {
    flex: 1,
    fontSize: 14,
    marginLeft: 12,
    color: "#555",
  },
  themeLabelActive: {
    color: "#4a6b7c",
    fontWeight: "600",
  },
  themeCheck: {
    color: "#4a6b7c",
    fontSize: 16,
    fontWeight: "700",
  },
  logoutRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    marginTop: 8,
  },
  logoutLabel: {
    flex: 1,
    fontSize: 14,
    marginLeft: 12,
    color: "#c0392b",
    fontWeight: "600",
  },
});
