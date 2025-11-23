import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { courses } from '../data/business';

const { width } = Dimensions.get('window');

export default function CoursesScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const CourseCard = ({ course, index }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 200,
        useNativeDriver: true,
      }).start();
    }, []);

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.96,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Animated.View
        style={[
          styles.courseCardWrapper,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => {}}
        >
          <LinearGradient
            colors={course.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.courseCard}
          >
            <Text style={styles.courseIcon}>{course.icon}</Text>
            <Text style={styles.courseName}>{course.name}</Text>
            <View style={styles.courseTypeBadge}>
              <Text style={styles.courseType}>{course.type}</Text>
            </View>
            <Text style={styles.courseDescription}>{course.description}</Text>
            <View style={styles.courseInfo}>
              <View style={styles.courseInfoItem}>
                <Text style={styles.courseInfoLabel}>משך הקורס</Text>
                <Text style={styles.courseInfoValue}>{course.duration}</Text>
              </View>
              <View style={styles.courseInfoItem}>
                <Text style={styles.courseInfoLabel}>מחיר</Text>
                <Text style={styles.coursePrice}>{course.price}₪</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.enrollButton}>
              <Text style={styles.enrollButtonText}>הרשמה עכשיו</Text>
            </TouchableOpacity>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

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
        <Text style={styles.headerTitle}>קורסים</Text>
        <Text style={styles.headerSubtitle}>לימוד מעשי להכנת מנות קטוגניות</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {courses.map((course, index) => (
          <CourseCard key={course.id} course={course} index={index} />
        ))}

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>למה לבחור בקורסים שלנו?</Text>
          <View style={styles.infoList}>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>✓</Text>
              <Text style={styles.infoText}>הוראות מפורטות וקלות להבנה</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>✓</Text>
              <Text style={styles.infoText}>גישה לכל התכנים לתמיד</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>✓</Text>
              <Text style={styles.infoText}>תמיכה ועזרה מהשף עודד טלמור</Text>
            </View>
          </View>
        </View>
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
  courseCardWrapper: {
    marginBottom: 25,
  },
  courseCard: {
    borderRadius: 24,
    padding: 28,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  courseIcon: {
    fontSize: 70,
    textAlign: 'center',
    marginBottom: 20,
  },
  courseName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  courseTypeBadge: {
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 18,
  },
  courseType: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  courseDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  courseInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  courseInfoItem: {
    alignItems: 'center',
  },
  courseInfoLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 6,
  },
  courseInfoValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  coursePrice: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  enrollButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  enrollButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoSection: {
    marginTop: 20,
    padding: 24,
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  infoTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  infoList: {
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoIcon: {
    fontSize: 20,
    color: '#10b981',
    marginLeft: 12,
    fontWeight: 'bold',
  },
  infoText: {
    fontSize: 16,
    color: '#d1d5db',
    flex: 1,
  },
});

