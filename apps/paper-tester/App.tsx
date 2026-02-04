import { LinearGradient } from 'expo-linear-gradient';
import * as React from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const FEED = [
  {
    id: '1',
    user: 'nova.vibes',
    caption: 'Golden hour on the rooftop. 🌇',
    hashtags: ['#sunset', '#citylife', '#foryou'],
    music: 'Velvet Nights · Luna Wave',
    likes: '1.2M',
    comments: '18.4K',
    shares: '6.2K',
    saves: '82K',
    views: '8.4M',
  },
  {
    id: '2',
    user: 'kai.motion',
    caption: 'Behind the scenes of our latest dance challenge.',
    hashtags: ['#dance', '#challenge', '#creator'],
    music: 'Pulse Runner · Echo Club',
    likes: '845K',
    comments: '9.6K',
    shares: '3.9K',
    saves: '41K',
    views: '4.9M',
  },
  {
    id: '3',
    user: 'mira.studio',
    caption: 'Quick edit tips for smoother transitions.',
    hashtags: ['#editing', '#tips', '#learnonthego'],
    music: 'Glitch Bloom · Nix',
    likes: '612K',
    comments: '7.3K',
    shares: '2.1K',
    saves: '55K',
    views: '3.6M',
  },
];

const TRENDING_SOUNDS = [
  'Velvet Nights · Luna Wave',
  'Pulse Runner · Echo Club',
  'Neon Drift · Solstice',
  'Midnight Bloom · Aira',
];

const TRENDING_TAGS = ['#foryou', '#viral', '#dance', '#editingtips', '#streetfood', '#travel'];

const NOTIFICATIONS = [
  { id: '1', text: 'Nova liked your video “City lights.”', time: '2m' },
  { id: '2', text: 'You gained 120 new followers today.', time: '1h' },
  { id: '3', text: 'Kai commented: “Teach me that transition!”', time: '3h' },
];

const PROFILE_STATS = [
  { label: 'Following', value: '284' },
  { label: 'Followers', value: '1.8M' },
  { label: 'Likes', value: '24.2M' },
];

const TABS = ['Feed', 'Discover', 'Inbox', 'Profile'] as const;

type Tab = (typeof TABS)[number];

type FeedMode = 'Following' | 'For You';

export default function App() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme !== 'light';
  const [activeTab, setActiveTab] = React.useState<Tab>('Feed');
  const [feedMode, setFeedMode] = React.useState<FeedMode>('For You');
  const [isUploadOpen, setUploadOpen] = React.useState(false);

  const palette = React.useMemo(
    () =>
      isDark
        ? {
            background: '#0b0b0f',
            surface: '#14141d',
            text: '#f7f7fb',
            muted: '#9ea0b6',
            accent: '#ff2d55',
            border: '#242437',
          }
        : {
            background: '#f7f7fb',
            surface: '#ffffff',
            text: '#12131a',
            muted: '#5e6074',
            accent: '#ff2d55',
            border: '#e5e6ef',
          },
    [isDark]
  );

  const renderFeedItem = ({ item, index }: { item: (typeof FEED)[number]; index: number }) => (
    <View style={[styles.feedCard, { height: SCREEN_HEIGHT }]}>
      <Image
        source={{ uri: `https://picsum.photos/seed/tok-${index}/900/1600` }}
        style={styles.feedImage}
      />
      <LinearGradient colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.85)']} style={styles.gradient} />

      <View style={styles.feedTopBar}>
        <View style={styles.feedModePill}>
          {(['Following', 'For You'] as FeedMode[]).map((mode) => (
            <Pressable
              key={mode}
              onPress={() => setFeedMode(mode)}
              style={[
                styles.feedModeButton,
                feedMode === mode && { backgroundColor: 'rgba(255,255,255,0.22)' },
              ]}>
              <Text style={styles.feedModeText}>{mode}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <View style={styles.feedContent}>
        <View style={styles.feedLeft}>
          <Text style={styles.userHandle}>@{item.user}</Text>
          <Text style={styles.caption}>{item.caption}</Text>
          <Text style={styles.hashtags}>{item.hashtags.join(' ')}</Text>
          <View style={styles.musicRow}>
            <Text style={styles.musicIcon}>🎵</Text>
            <Text style={styles.musicText}>{item.music}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{item.views} views</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>AI boost: trending</Text>
          </View>
        </View>
        <View style={styles.feedActions}>
          {[
            { icon: '❤️', value: item.likes, label: 'Like' },
            { icon: '💬', value: item.comments, label: 'Comment' },
            { icon: '🔄', value: item.shares, label: 'Share' },
            { icon: '🔖', value: item.saves, label: 'Save' },
          ].map((action) => (
            <View key={action.label} style={styles.actionItem}>
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionValue}>{action.value}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={styles.body}>
        {activeTab === 'Feed' && (
          <FlatList
            data={FEED}
            renderItem={renderFeedItem}
            keyExtractor={(item) => item.id}
            pagingEnabled
            showsVerticalScrollIndicator={false}
            snapToAlignment="start"
            decelerationRate="fast"
          />
        )}

        {activeTab === 'Discover' && (
          <ScrollView contentContainerStyle={styles.discoverContainer}>
            <View style={[styles.searchBar, { backgroundColor: palette.surface }]}> 
              <Text style={[styles.searchPlaceholder, { color: palette.muted }]}>
                Search creators, sounds, hashtags
              </Text>
            </View>
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Trending sounds</Text>
            {TRENDING_SOUNDS.map((sound) => (
              <View key={sound} style={[styles.card, { backgroundColor: palette.surface }]}> 
                <Text style={[styles.cardTitle, { color: palette.text }]}>{sound}</Text>
                <Text style={[styles.cardSubtitle, { color: palette.muted }]}>
                  Use sound · 120K videos
                </Text>
              </View>
            ))}
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Trending hashtags</Text>
            <View style={styles.tagRow}>
              {TRENDING_TAGS.map((tag) => (
                <View key={tag} style={[styles.tagChip, { borderColor: palette.border }]}> 
                  <Text style={[styles.tagText, { color: palette.text }]}>{tag}</Text>
                </View>
              ))}
            </View>
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Featured creators</Text>
            {['Studio Mira', 'Nova Vibes', 'Kai Motion'].map((creator) => (
              <View key={creator} style={[styles.creatorRow, { backgroundColor: palette.surface }]}> 
                <View style={styles.avatarPlaceholder} />
                <View style={styles.creatorInfo}>
                  <Text style={[styles.cardTitle, { color: palette.text }]}>{creator}</Text>
                  <Text style={[styles.cardSubtitle, { color: palette.muted }]}>1.2M followers</Text>
                </View>
                <Pressable style={[styles.followButton, { borderColor: palette.accent }]}> 
                  <Text style={[styles.followText, { color: palette.accent }]}>Follow</Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>
        )}

        {activeTab === 'Inbox' && (
          <ScrollView contentContainerStyle={styles.inboxContainer}>
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Notifications</Text>
            {NOTIFICATIONS.map((notice) => (
              <View key={notice.id} style={[styles.card, { backgroundColor: palette.surface }]}> 
                <Text style={[styles.cardTitle, { color: palette.text }]}>{notice.text}</Text>
                <Text style={[styles.cardSubtitle, { color: palette.muted }]}>{notice.time}</Text>
              </View>
            ))}
            <View style={[styles.card, { backgroundColor: palette.surface }]}> 
              <Text style={[styles.cardTitle, { color: palette.text }]}>Creator alerts</Text>
              <Text style={[styles.cardSubtitle, { color: palette.muted }]}>
                Real-time engagement counts enabled.
              </Text>
            </View>
          </ScrollView>
        )}

        {activeTab === 'Profile' && (
          <ScrollView contentContainerStyle={styles.profileContainer}>
            <View style={[styles.profileHeader, { backgroundColor: palette.surface }]}> 
              <View style={styles.profileAvatar} />
              <Text style={[styles.profileName, { color: palette.text }]}>@you.creator</Text>
              <Text style={[styles.profileBio, { color: palette.muted }]}>
                Short-form storyteller · Cinematic edits · NYC
              </Text>
              <View style={styles.profileStats}>
                {PROFILE_STATS.map((stat) => (
                  <View key={stat.label} style={styles.statItem}>
                    <Text style={[styles.statValue, { color: palette.text }]}>{stat.value}</Text>
                    <Text style={[styles.statLabel, { color: palette.muted }]}>{stat.label}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.profileButtons}>
                <Pressable style={[styles.primaryButton, { backgroundColor: palette.accent }]}> 
                  <Text style={styles.primaryButtonText}>Edit profile</Text>
                </Pressable>
                <Pressable style={[styles.secondaryButton, { borderColor: palette.border }]}> 
                  <Text style={[styles.secondaryButtonText, { color: palette.text }]}>Share</Text>
                </Pressable>
              </View>
            </View>
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Your videos</Text>
            <View style={styles.grid}>
              {Array.from({ length: 6 }).map((_, index) => (
                <View key={`grid-${index}`} style={[styles.gridItem, { borderColor: palette.border }]} />
              ))}
            </View>
            <View style={[styles.card, { backgroundColor: palette.surface }]}> 
              <Text style={[styles.cardTitle, { color: palette.text }]}>Sign in options</Text>
              <Text style={[styles.cardSubtitle, { color: palette.muted }]}>Email · Phone · Social</Text>
              <View style={styles.loginButtons}>
                {['Email', 'Phone', 'Google'].map((method) => (
                  <Pressable key={method} style={[styles.loginChip, { borderColor: palette.border }]}> 
                    <Text style={[styles.loginText, { color: palette.text }]}>{method}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </ScrollView>
        )}
      </View>

      <View style={[styles.tabBar, { backgroundColor: palette.surface, borderColor: palette.border }]}> 
        {TABS.map((tab) => (
          <Pressable key={tab} onPress={() => setActiveTab(tab)} style={styles.tabItem}>
            <Text
              style={[
                styles.tabLabel,
                { color: activeTab === tab ? palette.accent : palette.muted },
              ]}>
              {tab}
            </Text>
            {tab === 'Feed' && (
              <View style={[styles.activeDot, { opacity: activeTab === tab ? 1 : 0 }]} />
            )}
          </Pressable>
        ))}
        <Pressable
          onPress={() => setUploadOpen(true)}
          style={[styles.createButton, { backgroundColor: palette.accent }]}> 
          <Text style={styles.createText}>＋</Text>
        </Pressable>
      </View>

      <Modal transparent visible={isUploadOpen} animationType="slide">
        <Pressable style={styles.modalOverlay} onPress={() => setUploadOpen(false)}>
          <View style={[styles.modalSheet, { backgroundColor: palette.surface }]}> 
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Create</Text>
            {['Record video', 'Upload from library', 'Go Live (optional)'].map((option) => (
              <Pressable key={option} style={styles.modalOption}> 
                <Text style={[styles.cardTitle, { color: palette.text }]}>{option}</Text>
                <Text style={[styles.cardSubtitle, { color: palette.muted }]}>Trim · Speed · Effects</Text>
              </Pressable>
            ))}
            <Pressable
              onPress={() => setUploadOpen(false)}
              style={[styles.secondaryButton, { borderColor: palette.border }]}> 
              <Text style={[styles.secondaryButtonText, { color: palette.text }]}>Close</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  body: {
    flex: 1,
  },
  feedCard: {
    width: '100%',
    justifyContent: 'flex-end',
  },
  feedImage: {
    ...StyleSheet.absoluteFillObject,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  feedTopBar: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feedModePill: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 999,
    padding: 4,
  },
  feedModeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  feedModeText: {
    color: '#fff',
    fontWeight: '600',
  },
  liveBadge: {
    backgroundColor: '#ff2d55',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  liveText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  feedContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  feedLeft: {
    maxWidth: '68%',
  },
  userHandle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  caption: {
    color: '#fff',
    fontSize: 15,
    marginBottom: 6,
  },
  hashtags: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 6,
  },
  musicRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  musicIcon: {
    marginRight: 6,
  },
  musicText: {
    color: '#fff',
    fontSize: 13,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  metaText: {
    color: '#d9d9e0',
    fontSize: 12,
  },
  metaDot: {
    color: '#d9d9e0',
    marginHorizontal: 6,
  },
  feedActions: {
    alignItems: 'center',
    gap: 16,
    marginRight: 4,
  },
  actionItem: {
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    color: '#fff',
  },
  actionValue: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },
  discoverContainer: {
    padding: 16,
    gap: 12,
  },
  searchBar: {
    padding: 14,
    borderRadius: 14,
  },
  searchPlaceholder: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    gap: 6,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  cardSubtitle: {
    fontSize: 13,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 13,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    gap: 12,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#c3c6f5',
  },
  creatorInfo: {
    flex: 1,
  },
  followButton: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  followText: {
    fontWeight: '600',
  },
  inboxContainer: {
    padding: 16,
    gap: 12,
  },
  profileContainer: {
    padding: 16,
    gap: 16,
  },
  profileHeader: {
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    gap: 8,
  },
  profileAvatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#ffcf6a',
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
  },
  profileBio: {
    textAlign: 'center',
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 8,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
  },
  profileButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: '30%',
    aspectRatio: 9 / 16,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: '#2d2f3f',
  },
  loginButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  loginChip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  loginText: {
    fontSize: 13,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ff2d55',
    marginTop: 4,
  },
  createButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    gap: 12,
  },
  modalOption: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.1)',
  },
});
