import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';

const CommunityScreen = () => {
  const [activeTab, setActiveTab] = useState('gratitude'); // gratitude or reflections
  const [posts, setPosts] = useState([
    {
      id: 1,
      text: 'Grateful for morning coffee and quiet moments',
      timeAgo: '2h ago',
      hearts: 24,
      tab: 'gratitude',
    },
    {
      id: 2,
      text: 'Today was hard but I made it through',
      timeAgo: '5h ago',
      hearts: 48,
      tab: 'reflections',
    },
    {
      id: 3,
      text: 'Remembered to breathe before reacting today',
      timeAgo: '1d ago',
      hearts: 67,
      tab: 'reflections',
    },
    {
      id: 4,
      text: 'Thankful for supportive friends who check in',
      timeAgo: '1d ago',
      hearts: 35,
      tab: 'gratitude',
    },
  ]);

  const filteredPosts = posts.filter((post) => post.tab === activeTab);

  const handleHeart = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, hearts: post.hearts + 1 } : post
      )
    );
  };

  const handleShare = () => {
    Alert.alert(
      'Share Your Thoughts',
      'This feature allows you to share anonymously with the community.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Share',
          onPress: () => Alert.alert('Posted! 💜', 'Your post has been shared.'),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Community</Text>
        <Text style={styles.subtitle}>You're not alone 💜</Text>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'gratitude' && styles.tabActive,
            ]}
            onPress={() => setActiveTab('gratitude')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'gratitude' && styles.tabTextActive,
              ]}
            >
              Gratitude Wall
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'reflections' && styles.tabActive,
            ]}
            onPress={() => setActiveTab('reflections')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'reflections' && styles.tabTextActive,
              ]}
            >
              Reflections
            </Text>
          </TouchableOpacity>
        </View>

        {/* Posts */}
        <ScrollView style={styles.postsContainer} showsVerticalScrollIndicator={false}>
          {filteredPosts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              <Text style={styles.postText}>{post.text}</Text>
              <View style={styles.postFooter}>
                <Text style={styles.postAuthor}>— Anonymous, {post.timeAgo}</Text>
                <TouchableOpacity
                  style={styles.heartButton}
                  onPress={() => handleHeart(post.id)}
                >
                  <Text style={styles.heartIcon}>💜</Text>
                  <Text style={styles.heartCount}>{post.hearts}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <View style={styles.moderationNote}>
            <Text style={styles.moderationText}>
              All posts reviewed for kindness
            </Text>
          </View>
        </ScrollView>

        {/* Share Button */}
        <TouchableOpacity style={styles.fab} onPress={handleShare}>
          <Text style={styles.fabIcon}>+</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: typography.h1,
    fontWeight: typography.semiBold,
    color: colors.textDark,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  subtitle: {
    fontSize: typography.bodyLarge,
    color: colors.textMedium,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.small,
    backgroundColor: colors.white,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.textLight,
  },
  tabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabText: {
    fontSize: typography.bodyRegular,
    color: colors.textMedium,
    fontWeight: typography.medium,
  },
  tabTextActive: {
    color: colors.white,
  },
  postsContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  postCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  postText: {
    fontSize: typography.bodyRegular,
    color: colors.textDark,
    lineHeight: typography.lineHeightBody,
    marginBottom: spacing.sm,
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postAuthor: {
    fontSize: typography.caption,
    color: colors.textMedium,
  },
  heartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  heartIcon: {
    fontSize: 16,
  },
  heartCount: {
    fontSize: typography.caption,
    color: colors.textMedium,
    fontWeight: typography.medium,
  },
  moderationNote: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  moderationText: {
    fontSize: typography.caption,
    color: colors.textMedium,
    fontStyle: 'italic',
  },
  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 32,
    color: colors.white,
    fontWeight: typography.regular,
  },
});

export default CommunityScreen;
