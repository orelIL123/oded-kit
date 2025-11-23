import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { events } from '../data/business';

export default function EventsScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const event = events[0]; // Get first event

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
        <Text style={styles.headerTitle}>ערב קיטו</Text>
        <Text style={styles.headerSubtitle}>אירוע קולינרי פעם בשבועיים</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.eventCard}>
          <LinearGradient
            colors={['#3b82f6', '#2563eb']}
            style={styles.eventGradient}
          >
            <Text style={styles.eventIcon}>🍽️</Text>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <View style={styles.eventDateContainer}>
              <Text style={styles.eventDateLabel}>תאריך</Text>
              <Text style={styles.eventDate}>{event.date}</Text>
              <Text style={styles.eventTime}>{event.time}</Text>
            </View>
            <Text style={styles.eventDescription}>{event.description}</Text>
            <View style={styles.eventLocation}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText}>{event.location}</Text>
            </View>
            <View style={styles.eventPriceContainer}>
              <Text style={styles.eventPriceLabel}>מחיר</Text>
              <Text style={styles.eventPrice}>{event.price}₪</Text>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>תפריט 7 מנות</Text>
          {event.menu.map((item, index) => (
            <View key={index} style={styles.menuItem}>
              <View style={styles.menuItemNumber}>
                <Text style={styles.menuItemNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.menuItemText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.highlightsSection}>
          <Text style={styles.highlightsTitle}>מה כלול בערב?</Text>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightIcon}>🍷</Text>
            <Text style={styles.highlightText}>יין קטוגני</Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightIcon}>👨‍🍳</Text>
            <Text style={styles.highlightText}>הרצאה של השף עודד טלמור</Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightIcon}>🍽️</Text>
            <Text style={styles.highlightText}>7 מנות קטוגניות מעולות</Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightIcon}>👥</Text>
            <Text style={styles.highlightText}>חוויה חברתית מהנה</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.registerButton}>
          <LinearGradient
            colors={['#8b5cf6', '#6366f1']}
            style={styles.registerGradient}
          >
            <Text style={styles.registerButtonText}>הרשמה לערב הבא</Text>
          </LinearGradient>
        </TouchableOpacity>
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
  eventCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 25,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  eventGradient: {
    padding: 30,
    alignItems: 'center',
  },
  eventIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  eventTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  eventDateContainer: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    width: '100%',
  },
  eventDateLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  eventDate: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  eventDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.95)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  eventLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
  },
  locationIcon: {
    fontSize: 20,
    marginLeft: 8,
  },
  locationText: {
    fontSize: 16,
    color: '#fff',
  },
  eventPriceContainer: {
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    width: '100%',
  },
  eventPriceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  eventPrice: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  menuSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    padding: 14,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 12,
  },
  menuItemNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8b5cf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  menuItemNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  menuItemText: {
    fontSize: 16,
    color: '#e5e7eb',
    flex: 1,
    textAlign: 'right',
  },
  highlightsSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  highlightsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    padding: 14,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 12,
  },
  highlightIcon: {
    fontSize: 24,
    marginLeft: 12,
  },
  highlightText: {
    fontSize: 16,
    color: '#e5e7eb',
    flex: 1,
    textAlign: 'right',
  },
  registerButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 10,
  },
  registerGradient: {
    paddingVertical: 18,
    paddingHorizontal: 40,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

