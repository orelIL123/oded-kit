import React, { useRef, useEffect, useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// Theme colors matching HomeScreen
const COLORS = {
  primary: '#10B981',
  secondary: '#8B5CF6',
  accent: '#F59E0B',
  danger: '#EF4444',
  dark: '#1A1A2E',
  background: '#FAFAFA',
  card: '#FFF',
  text: '#1A1A2E',
  textLight: '#666',
  textMuted: '#999',
  border: '#F0F0F0',
};

export default function RecipeDetailScreen({ route }) {
  const { recipe } = route.params;
  const [checkedIngredients, setCheckedIngredients] = useState([]);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const headerScale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(headerScale, {
        toValue: 1,
        tension: 50,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const toggleIngredient = (index) => {
    if (checkedIngredients.includes(index)) {
      setCheckedIngredients(checkedIngredients.filter(i => i !== index));
    } else {
      setCheckedIngredients([...checkedIngredients, index]);
    }
  };

  const AnimatedSection = ({ children, delay = 0, style }) => {
    const sectionAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(sectionAnim, {
        toValue: 1,
        duration: 500,
        delay,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View
        style={[
          style,
          {
            opacity: sectionAnim,
            transform: [
              {
                translateY: sectionAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [25, 0],
                }),
              },
            ],
          },
        ]}
      >
        {children}
      </Animated.View>
    );
  };

  const IngredientItem = ({ ingredient, index }) => {
    const isChecked = checkedIngredients.includes(index);
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const checkAnim = useRef(new Animated.Value(isChecked ? 1 : 0)).current;

    useEffect(() => {
      Animated.spring(checkAnim, {
        toValue: isChecked ? 1 : 0,
        tension: 300,
        friction: 10,
        useNativeDriver: true,
      }).start();
    }, [isChecked]);

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.96,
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
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => toggleIngredient(index)}
        >
          <View style={[styles.ingredientRow, isChecked && styles.ingredientRowChecked]}>
            <Animated.View
              style={[
                styles.ingredientCheck,
                {
                  backgroundColor: checkAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [COLORS.border, COLORS.primary],
                  }),
                  transform: [
                    {
                      scale: checkAnim.interpolate({
                        inputRange: [0, 0.5, 1],
                        outputRange: [1, 1.2, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              {isChecked && <Ionicons name="checkmark" size={16} color="#FFF" />}
            </Animated.View>
            <Text style={[styles.ingredientText, isChecked && styles.ingredientTextChecked]}>
              {ingredient}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const InstructionItem = ({ instruction, index }) => {
    const [expanded, setExpanded] = useState(false);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.98,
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

    const colors = [COLORS.primary, COLORS.secondary, COLORS.accent];
    const stepColor = colors[index % 3];

    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => setExpanded(!expanded)}
        >
          <View style={[styles.instructionItem, expanded && { backgroundColor: stepColor + '08' }]}>
            <View style={[styles.stepNumber, { backgroundColor: stepColor }]}>
              <Text style={styles.stepNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.instructionText}>{instruction}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <Animated.View
        style={[
          styles.heroSection,
          {
            opacity: fadeAnim,
            transform: [{ scale: headerScale }],
          },
        ]}
      >
        <View style={styles.emojiContainer}>
          <Ionicons name="ios-restaurant-outline" size={85} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>{recipe.title}</Text>
        <View style={[styles.categoryBadge, { backgroundColor: COLORS.primary }]}>
          <Text style={styles.categoryText}>{recipe.category}</Text>
        </View>
      </Animated.View>

      {/* Quick Info */}
      <AnimatedSection delay={100} style={styles.infoCard}>
        <View style={styles.infoGrid}>
          {[
            { label: 'Prep', value: recipe.prepTime, icon: 'time-outline', color: COLORS.primary },
            { label: 'Cook', value: recipe.cookTime, icon: 'flame-outline', color: COLORS.secondary },
            { label: 'Serves', value: recipe.servings, icon: 'people-outline', color: COLORS.accent },
            { label: 'Level', value: recipe.difficulty, icon: 'podium-outline', color: COLORS.danger },
          ].map((item, index) => (
            <View key={index} style={styles.infoItem}>
              <View style={[styles.infoIconBg, { backgroundColor: item.color + '15' }]}>
                <Ionicons name={item.icon} size={22} color={item.color} />
              </View>
              <Text style={styles.infoValue}>{item.value}</Text>
              <Text style={styles.infoLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </AnimatedSection>

      {/* Description */}
      <AnimatedSection delay={200} style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: COLORS.primary }]} />
          <Text style={styles.sectionTitle}>Description</Text>
        </View>
        <Text style={styles.description}>{recipe.description}</Text>
      </AnimatedSection>

      {/* Nutrition */}
      <AnimatedSection delay={300} style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: COLORS.secondary }]} />
          <Text style={styles.sectionTitle}>Nutrition Facts</Text>
        </View>
        <View style={styles.nutritionGrid}>
          {[
            { label: 'Calories', value: recipe.nutrition.calories, color: COLORS.danger },
            { label: 'Protein', value: recipe.nutrition.protein, color: COLORS.primary },
            { label: 'Fat', value: recipe.nutrition.fat, color: COLORS.accent },
            { label: 'Carbs', value: recipe.nutrition.carbs, color: COLORS.secondary },
          ].map((item, index) => (
            <View key={index} style={styles.nutritionItem}>
              <View style={[styles.nutritionDot, { backgroundColor: item.color }]} />
              <Text style={[styles.nutritionValue, { color: item.color }]}>{item.value}</Text>
              <Text style={styles.nutritionLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </AnimatedSection>

      {/* Ingredients */}
      <AnimatedSection delay={400} style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: COLORS.accent }]} />
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <Text style={styles.ingredientCount}>
            {checkedIngredients.length}/{recipe.ingredients.length}
          </Text>
        </View>
        <View style={styles.ingredientsList}>
          {recipe.ingredients.map((ingredient, index) => (
            <IngredientItem key={index} ingredient={ingredient} index={index} />
          ))}
        </View>
      </AnimatedSection>

      {/* Instructions */}
      <AnimatedSection delay={500} style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionAccent, { backgroundColor: COLORS.dark }]} />
          <Text style={styles.sectionTitle}>Instructions</Text>
        </View>
        <View style={styles.instructionsList}>
          {recipe.instructions.map((instruction, index) => (
            <InstructionItem key={index} instruction={instruction} index={index} />
          ))}
        </View>
      </AnimatedSection>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroSection: {
    backgroundColor: COLORS.card,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
  },
  emojiContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 3,
    borderColor: COLORS.primary + '20',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 14,
    letterSpacing: -0.5,
  },
  categoryBadge: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  infoCard: {
    marginHorizontal: 20,
    marginTop: -25,
    backgroundColor: COLORS.card,
    borderRadius: 28,
    padding: 24,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    alignItems: 'center',
    flex: 1,
  },
  infoIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: COLORS.card,
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionAccent: {
    width: 4,
    height: 24,
    borderRadius: 2,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
    letterSpacing: -0.3,
  },
  ingredientCount: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '700',
  },
  description: {
    fontSize: 15,
    color: COLORS.textLight,
    lineHeight: 26,
    textAlign: 'right',
  },
  nutritionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionItem: {
    alignItems: 'center',
    flex: 1,
  },
  nutritionDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginBottom: 12,
  },
  nutritionValue: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  nutritionLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  ingredientsList: {
    gap: 10,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ingredientRowChecked: {
    backgroundColor: COLORS.primary + '08',
    borderColor: COLORS.primary + '30',
  },
  ingredientCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  ingredientText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    textAlign: 'right',
    fontWeight: '500',
  },
  ingredientTextChecked: {
    textDecorationLine: 'line-through',
    color: COLORS.textMuted,
  },
  instructionsList: {
    gap: 14,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.background,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  instructionText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textLight,
    lineHeight: 26,
    textAlign: 'right',
    paddingTop: 8,
  },
});
