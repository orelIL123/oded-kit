import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function CalculatorScreen({ navigation }) {
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activity, setActivity] = useState('low');
  const [goal, setGoal] = useState('maintain');
  const [results, setResults] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const resultsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const calculateMacros = () => {
    if (!age || !weight || !height) {
      alert('אנא מלא את כל השדות');
      return;
    }

    const ageNum = parseInt(age);
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    // BMR calculation (Mifflin-St Jeor Equation)
    let bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;

    // Activity multiplier
    const activityMultipliers = {
      low: 1.2,
      moderate: 1.55,
      high: 1.725,
    };
    const tdee = bmr * activityMultipliers[activity];

    // Goal adjustment
    const goalMultipliers = {
      lose: 0.85,
      maintain: 1.0,
      gain: 1.15,
    };
    const calories = tdee * goalMultipliers[goal];

    // Keto macros (75% fat, 20% protein, 5% carbs)
    const fatGrams = Math.round((calories * 0.75) / 9);
    const proteinGrams = Math.round((calories * 0.20) / 4);
    const carbsGrams = Math.round((calories * 0.05) / 4);

    setResults({
      calories: Math.round(calories),
      fat: fatGrams,
      protein: proteinGrams,
      carbs: carbsGrams,
    });

    Animated.spring(resultsAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  };

  const activityOptions = [
    { value: 'low', label: 'פעילות נמוכה', desc: 'פחות מ-3 אימונים בשבוע' },
    { value: 'moderate', label: 'פעילות בינונית', desc: '3-5 אימונים בשבוע' },
    { value: 'high', label: 'פעילות גבוהה', desc: '6+ אימונים בשבוע' },
  ];

  const goalOptions = [
    { value: 'lose', label: 'ירידה במשקל', icon: '⬇️' },
    { value: 'maintain', label: 'שמירה על משקל', icon: '➡️' },
    { value: 'gain', label: 'עלייה במשקל', icon: '⬆️' },
  ];

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={['#0f0f1e', '#1a1a2e', '#16213e']}
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← חזור</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>מחשבון קטוגני</Text>
        <Text style={styles.headerSubtitle}>חישוב מאקרו מותאם אישית</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>פרטים אישיים</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>גיל</Text>
            <TextInput
              style={styles.input}
              placeholder="הכנס גיל"
              placeholderTextColor="#6b7280"
              value={age}
              onChangeText={setAge}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>משקל (ק"ג)</Text>
            <TextInput
              style={styles.input}
              placeholder="הכנס משקל"
              placeholderTextColor="#6b7280"
              value={weight}
              onChangeText={setWeight}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>גובה (ס"מ)</Text>
            <TextInput
              style={styles.input}
              placeholder="הכנס גובה"
              placeholderTextColor="#6b7280"
              value={height}
              onChangeText={setHeight}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>רמת פעילות</Text>
          {activityOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.optionButton,
                activity === option.value && styles.optionButtonActive,
              ]}
              onPress={() => setActivity(option.value)}
            >
              <LinearGradient
                colors={
                  activity === option.value
                    ? ['#8b5cf6', '#6366f1']
                    : ['#1a1a2e', '#16213e']
                }
                style={styles.optionGradient}
              >
                <Text
                  style={[
                    styles.optionLabel,
                    activity === option.value && styles.optionLabelActive,
                  ]}
                >
                  {option.label}
                </Text>
                <Text
                  style={[
                    styles.optionDesc,
                    activity === option.value && styles.optionDescActive,
                  ]}
                >
                  {option.desc}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>מטרה</Text>
          <View style={styles.goalGrid}>
            {goalOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.goalButton,
                  goal === option.value && styles.goalButtonActive,
                ]}
                onPress={() => setGoal(option.value)}
              >
                <LinearGradient
                  colors={
                    goal === option.value
                      ? ['#8b5cf6', '#6366f1']
                      : ['#1a1a2e', '#16213e']
                  }
                  style={styles.goalGradient}
                >
                  <Text style={styles.goalIcon}>{option.icon}</Text>
                  <Text
                    style={[
                      styles.goalLabel,
                      goal === option.value && styles.goalLabelActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.calculateButton} onPress={calculateMacros}>
          <LinearGradient
            colors={['#8b5cf6', '#6366f1']}
            style={styles.calculateGradient}
          >
            <Text style={styles.calculateButtonText}>חשב מאקרו</Text>
          </LinearGradient>
        </TouchableOpacity>

        {results && (
          <Animated.View
            style={[
              styles.resultsSection,
              {
                opacity: resultsAnim,
                transform: [
                  {
                    scale: resultsAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.9, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.resultsTitle}>התוצאות שלך</Text>
            <View style={styles.resultsGrid}>
              <View style={styles.resultCard}>
                <Text style={styles.resultIcon}>🔥</Text>
                <Text style={styles.resultLabel}>קלוריות</Text>
                <Text style={styles.resultValue}>{results.calories}</Text>
              </View>
              <View style={styles.resultCard}>
                <Text style={styles.resultIcon}>🥑</Text>
                <Text style={styles.resultLabel}>שומן</Text>
                <Text style={styles.resultValue}>{results.fat}ג</Text>
              </View>
              <View style={styles.resultCard}>
                <Text style={styles.resultIcon}>💪</Text>
                <Text style={styles.resultLabel}>חלבון</Text>
                <Text style={styles.resultValue}>{results.protein}ג</Text>
              </View>
              <View style={styles.resultCard}>
                <Text style={styles.resultIcon}>🌾</Text>
                <Text style={styles.resultLabel}>פחמימות</Text>
                <Text style={styles.resultValue}>{results.carbs}ג</Text>
              </View>
            </View>
          </Animated.View>
        )}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1e',
  },
  header: {
    padding: 25,
    paddingTop: 15,
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(139, 92, 246, 0.3)',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#a78bfa',
    textAlign: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 15,
    right: 20,
    padding: 8,
    zIndex: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: '#a78bfa',
    fontWeight: '600',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  inputSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'right',
  },
  inputGroup: {
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 16,
    color: '#a78bfa',
    marginBottom: 8,
    textAlign: 'right',
    fontWeight: '600',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    textAlign: 'right',
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  optionsSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  optionButton: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  optionButtonActive: {
    borderColor: '#8b5cf6',
  },
  optionGradient: {
    padding: 18,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9ca3af',
    marginBottom: 4,
    textAlign: 'right',
  },
  optionLabelActive: {
    color: '#fff',
  },
  optionDesc: {
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'right',
  },
  optionDescActive: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  goalGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  goalButton: {
    width: '30%',
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  goalButtonActive: {
    borderColor: '#8b5cf6',
  },
  goalGradient: {
    padding: 16,
    alignItems: 'center',
  },
  goalIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  goalLabel: {
    fontSize: 13,
    color: '#9ca3af',
    textAlign: 'center',
    fontWeight: '600',
  },
  goalLabelActive: {
    color: '#fff',
  },
  calculateButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 10,
  },
  calculateGradient: {
    paddingVertical: 18,
    paddingHorizontal: 40,
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultsSection: {
    marginTop: 30,
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  resultsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  resultCard: {
    width: '48%',
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  resultIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  resultLabel: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a78bfa',
  },
});

