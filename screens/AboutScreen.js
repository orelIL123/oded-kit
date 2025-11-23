import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { businessInfo } from '../data/business';

export default function AboutScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePhonePress = () => {
    Linking.openURL(`tel:${businessInfo.phone}`);
  };

  const handleWebsitePress = () => {
    Linking.openURL(businessInfo.website);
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
        <Text style={styles.headerTitle}>על השף</Text>
        <Text style={styles.headerSubtitle}>{businessInfo.chef.name}</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.chefCard}>
          <LinearGradient
            colors={['#8b5cf6', '#6366f1']}
            style={styles.chefGradient}
          >
            <Text style={styles.chefIcon}>👨‍🍳</Text>
            <Text style={styles.chefName}>{businessInfo.chef.name}</Text>
            <Text style={styles.chefTitle}>שף ומפתח שיטת "קיטו שפוי"</Text>
          </LinearGradient>
        </View>

        <View style={styles.storySection}>
          <Text style={styles.sectionTitle}>הסיפור שלי</Text>
          <Text style={styles.storyText}>{businessInfo.chef.story}</Text>
        </View>

        <View style={styles.quotesSection}>
          <Text style={styles.sectionTitle}>מה אומרים עליי</Text>
          {businessInfo.chef.quotes.map((quote, index) => (
            <View key={index} style={styles.quoteCard}>
              <Text style={styles.quoteIcon}>💬</Text>
              <Text style={styles.quoteText}>{quote}</Text>
            </View>
          ))}
        </View>

        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>יצירת קשר</Text>
          
          <TouchableOpacity
            style={styles.contactItem}
            onPress={handlePhonePress}
          >
            <Text style={styles.contactIcon}>📞</Text>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>טלפון</Text>
              <Text style={styles.contactValue}>{businessInfo.phone}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={handleWebsitePress}
          >
            <Text style={styles.contactIcon}>🌐</Text>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>אתר אינטרנט</Text>
              <Text style={styles.contactValue}>{businessInfo.website}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>📍</Text>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>כתובת</Text>
              <Text style={styles.contactValue}>{businessInfo.address}</Text>
            </View>
          </View>
        </View>

        <View style={styles.businessSection}>
          <Text style={styles.sectionTitle}>על העסק</Text>
          <Text style={styles.businessDescription}>{businessInfo.description}</Text>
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
    fontSize: 18,
    color: '#a78bfa',
    textAlign: 'center',
    fontWeight: '600',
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
  chefCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 25,
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  chefGradient: {
    padding: 35,
    alignItems: 'center',
  },
  chefIcon: {
    fontSize: 90,
    marginBottom: 20,
  },
  chefName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  chefTitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  storySection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 18,
    textAlign: 'right',
  },
  storyText: {
    fontSize: 17,
    color: '#d1d5db',
    lineHeight: 28,
    textAlign: 'right',
  },
  quotesSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  quoteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    padding: 18,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  quoteIcon: {
    fontSize: 24,
    marginLeft: 12,
  },
  quoteText: {
    fontSize: 16,
    color: '#e5e7eb',
    flex: 1,
    textAlign: 'right',
    lineHeight: 26,
    fontStyle: 'italic',
  },
  contactSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  contactIcon: {
    fontSize: 28,
    marginLeft: 15,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 13,
    color: '#9ca3af',
    marginBottom: 4,
    textAlign: 'right',
  },
  contactValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'right',
  },
  businessSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  businessDescription: {
    fontSize: 17,
    color: '#d1d5db',
    lineHeight: 28,
    textAlign: 'right',
  },
});

