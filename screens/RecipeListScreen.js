import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Animated,
  Dimensions,
} from 'react-native';
import { recipes, categories } from '../data/recipes';

const { width } = Dimensions.get('window');

// Theme colors matching HomeScreen
const COLORS = {
  primary: '#10B981',
  secondary: '#8B5CF6',
  accent: '#F59E0B',
  dark: '#1A1A2E',
  background: '#FAFAFA',
  card: '#FFF',
  text: '#1A1A2E',
  textLight: '#666',
  textMuted: '#999',
  border: '#F0F0F0',
};

export default function RecipeListScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('הכל');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const searchAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(searchAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'הכל' || recipe.category === selectedCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const RecipeCard = ({ item, index }) => {
    const cardAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    }, []);

    const handlePressIn = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 0.96,
          tension: 300,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: false,
        }),
      ]).start();
    };

    const handlePressOut = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 300,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start();
    };

    // Assign colors based on category
    const getCategoryColor = () => {
      const colors = [COLORS.primary, COLORS.secondary, COLORS.accent];
      return colors[index % 3];
    };

    const cardColor = getCategoryColor();

    return (
      <Animated.View
        style={[
          styles.cardContainer,
          {
            opacity: cardAnim,
            transform: [
              { scale: scaleAnim },
              {
                translateY: cardAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [40, 0],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
        >
          <Animated.View
            style={[
              styles.card,
              {
                shadowColor: cardColor,
                shadowOpacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.1, 0.3],
                }),
                shadowRadius: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [15, 25],
                }),
              },
            ]}
          >
            {/* Accent Strip */}
            <View style={[styles.cardAccentStrip, { backgroundColor: cardColor }]} />

            {/* Image Placeholder */}
            <View style={[styles.cardImageArea, { backgroundColor: cardColor + '10' }]}>
              <Text style={styles.cardEmoji}>{item.image}</Text>
            </View>

            {/* Card Content */}
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <View style={[styles.categoryBadge, { backgroundColor: cardColor }]}>
                  <Text style={styles.categoryBadgeText}>{item.category}</Text>
                </View>
              </View>

              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.description}
              </Text>

              <View style={styles.cardMeta}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaIcon}>⏱</Text>
                  <Text style={styles.metaText}>{item.prepTime}</Text>
                </View>
                <View style={[styles.metaDivider, { backgroundColor: cardColor + '30' }]} />
                <View style={styles.metaItem}>
                  <Text style={styles.metaIcon}>👥</Text>
                  <Text style={styles.metaText}>{item.servings}</Text>
                </View>
                <View style={[styles.metaDivider, { backgroundColor: cardColor + '30' }]} />
                <View style={styles.metaItem}>
                  <Text style={styles.metaIcon}>📊</Text>
                  <Text style={styles.metaText}>{item.difficulty}</Text>
                </View>
              </View>

              {/* Arrow indicator */}
              <View style={[styles.arrowContainer, { backgroundColor: cardColor + '15' }]}>
                <Text style={[styles.arrowText, { color: cardColor }]}>→</Text>
              </View>
            </View>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const CategoryPill = ({ item, index }) => {
    const isSelected = selectedCategory === item;
    const pillAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
      Animated.timing(pillAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 50,
        useNativeDriver: true,
      }).start();
    }, []);

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.92,
        tension: 300,
        friction: 10,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 300,
        friction: 10,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Animated.View
        style={{
          opacity: pillAnim,
          transform: [
            { scale: scaleAnim },
            {
              translateX: pillAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-20, 0],
              }),
            },
          ],
        }}
      >
        <TouchableOpacity
          style={[
            styles.categoryPill,
            isSelected && styles.categoryPillActive
          ]}
          onPress={() => setSelectedCategory(item)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1}
        >
          <Text
            style={[
              styles.categoryPillText,
              isSelected && styles.categoryPillTextActive
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Search */}
      <Animated.View
        style={[
          styles.searchSection,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: searchAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.searchWrapper,
            searchFocused && styles.searchWrapperFocused,
          ]}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search recipes..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearButton}>✕</Text>
            </TouchableOpacity>
          )}
        </Animated.View>
      </Animated.View>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item, index }) => (
            <CategoryPill item={item} index={index} />
          )}
        />
      </View>

      {/* Results Count */}
      <Animated.View style={[styles.resultsCount, { opacity: fadeAnim }]}>
        <Text style={styles.resultsText}>
          {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'} found
        </Text>
      </Animated.View>

      {/* Recipes List */}
      <FlatList
        data={filteredRecipes}
        renderItem={({ item, index }) => <RecipeCard item={item} index={index} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🍽</Text>
            <Text style={styles.emptyTitle}>No recipes found</Text>
            <Text style={styles.emptySubtitle}>Try a different search or category</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
    backgroundColor: COLORS.background,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 18,
    paddingHorizontal: 18,
    height: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  searchWrapperFocused: {
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.15,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500',
  },
  clearButton: {
    fontSize: 18,
    color: COLORS.textMuted,
    padding: 5,
  },
  categoriesSection: {
    paddingVertical: 15,
    backgroundColor: COLORS.background,
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryPill: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    marginRight: 10,
    borderRadius: 25,
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  categoryPillActive: {
    backgroundColor: COLORS.dark,
    borderColor: COLORS.dark,
  },
  categoryPillText: {
    fontSize: 14,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  categoryPillTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  resultsCount: {
    paddingHorizontal: 24,
    paddingBottom: 10,
  },
  resultsText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 30,
  },
  cardContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  cardAccentStrip: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    zIndex: 10,
  },
  cardImageArea: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardEmoji: {
    fontSize: 80,
  },
  cardContent: {
    padding: 22,
    position: 'relative',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    flex: 1,
    textAlign: 'right',
    marginLeft: 12,
    letterSpacing: -0.3,
  },
  categoryBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.3,
  },
  cardDescription: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'right',
    lineHeight: 22,
    marginBottom: 18,
  },
  cardMeta: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    fontSize: 15,
    marginRight: 6,
  },
  metaText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  metaDivider: {
    width: 1,
    height: 18,
    marginHorizontal: 18,
  },
  arrowContainer: {
    position: 'absolute',
    right: 22,
    bottom: 22,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyIcon: {
    fontSize: 70,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: COLORS.textMuted,
  },
});

