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

export default function CoachingScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const features = [
    { icon: '📋', title: 'תפריט מותאם אישית', desc: 'תפריט יומי מותאם לטעמים ולצרכים שלך' },
    { icon: '📞', title: 'פגישות שבועיות', desc: 'מעקב צמוד ופגישות אישיות עם השף' },
    { icon: '📊', title: 'מעקב התקדמות', desc: 'ניטור משקל, מדידות ומדדים בריאותיים' },
    { icon: '💬', title: 'תמיכה 24/7', desc: 'זמינות לשאלות וייעוץ בכל עת' },
    { icon: '🎯', title: 'מטרות מותאמות', desc: 'הגדרת מטרות ריאליות והשגתן' },
    { icon: '📚', title: 'חומרי לימוד', desc: 'מדריכים, מתכונים וטיפים בלעדיים' },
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
        <Text style={styles.headerTitle}>ליווי אישי פרימיום</Text>
        <Text style={styles.headerSubtitle}>מסלול מותאם אישית בשיטת Keto Chef</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heroSection}>
          <LinearGradient
            colors={['#10b981', '#059669']}
            style={styles.heroGradient}
          >
            <Text style={styles.heroIcon}>👤</Text>
            <Text style={styles.heroTitle}>ליווי אישי אחד על אחד</Text>
            <Text style={styles.heroDescription}>
              מסלול מותאם אישית עם השף עודד טלמור. תפריט מותאם, מעקב צמוד ותמיכה מלאה בדרך להצלחה.
            </Text>
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>מחיר</Text>
              <Text style={styles.priceValue}>1,200₪</Text>
              <Text style={styles.pricePeriod}>לחודש</Text>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>מה כלול במסלול?</Text>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDesc}>{feature.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.processSection}>
          <Text style={styles.sectionTitle}>איך זה עובד?</Text>
          <View style={styles.processStep}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepText}>פגישת היכרות והערכה ראשונית</Text>
          </View>
          <View style={styles.processStep}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepText}>בניית תפריט מותאם אישית</Text>
          </View>
          <View style={styles.processStep}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepText}>פגישות שבועיות ומעקב</Text>
          </View>
          <View style={styles.processStep}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>4</Text>
            </View>
            <Text style={styles.stepText}>התאמות ושיפורים מתמידים</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.contactButton}>
          <LinearGradient
            colors={['#10b981', '#059669']}
            style={styles.contactGradient}
          >
            <Text style={styles.contactButtonText}>צור קשר להרשמה</Text>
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
  heroSection: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 25,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  heroGradient: {
    padding: 35,
    alignItems: 'center',
  },
  heroIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  heroDescription: {
    fontSize: 17,
    color: 'rgba(255, 255, 255, 0.95)',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 24,
  },
  priceContainer: {
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    width: '100%',
  },
  priceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  priceValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  pricePeriod: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  featuresSection: {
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
    marginBottom: 20,
    textAlign: 'right',
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
    padding: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  featureIcon: {
    fontSize: 32,
    marginLeft: 12,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
    textAlign: 'right',
  },
  featureDesc: {
    fontSize: 15,
    color: '#d1d5db',
    textAlign: 'right',
    lineHeight: 22,
  },
  processSection: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  processStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  stepNumberText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  stepText: {
    fontSize: 16,
    color: '#e5e7eb',
    flex: 1,
    textAlign: 'right',
  },
  contactButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 10,
  },
  contactGradient: {
    paddingVertical: 18,
    paddingHorizontal: 40,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

