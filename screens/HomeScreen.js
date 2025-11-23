import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
  Platform,
  Image,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Font from 'expo-font';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; // 2 cards per row with padding
const CARD_HEIGHT = 200;

export default function HomeScreen({ navigation }) {
  const [expandedCard, setExpandedCard] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Load custom font
  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          'CinzelDecorative_700Bold': require('../fonts/Cinzel_Decorative,Heebo/Cinzel_Decorative/CinzelDecorative-Bold.ttf'),
        });
        setFontsLoaded(true);
      } catch (error) {
        console.error('Error loading fonts:', error);
        setFontsLoaded(true); // Continue even if font fails
      }
    }
    loadFonts();
  }, []);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const menuAnim = useRef(new Animated.Value(-320)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;
  const headerAnim = useRef(new Animated.Value(0)).current;

  // Card stack animations
  const cardAnims = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  // Press/bounce animations for each card
  const cardPressAnims = [
    useRef(new Animated.Value(1)).current,
    useRef(new Animated.Value(1)).current,
    useRef(new Animated.Value(1)).current,
    useRef(new Animated.Value(1)).current,
  ];

  // Card entrance animations (staggered)
  const cardEntranceAnims = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  // Rotation animations for 3D tilt effect
  const cardRotateAnims = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  // Glow/pulse animation for expanded card
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(100, [
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Staggered card entrance animation
    setTimeout(() => {
      Animated.stagger(120,
        cardEntranceAnims.map(anim =>
          Animated.spring(anim, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          })
        )
      ).start();
    }, 400);
  }, []);

  // Glow pulse effect for expanded cards
  useEffect(() => {
    if (expandedCard !== null) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      glowAnim.setValue(0);
    }
  }, [expandedCard]);

  // Press in/out handlers for bounce effect
  const handlePressIn = (index) => {
    Animated.parallel([
      Animated.spring(cardPressAnims[index], {
        toValue: 0.95,
        tension: 100,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.spring(cardRotateAnims[index], {
        toValue: 1,
        tension: 100,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = (index) => {
    Animated.parallel([
      Animated.spring(cardPressAnims[index], {
        toValue: 1,
        tension: 40,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(cardRotateAnims[index], {
        toValue: 0,
        tension: 40,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const toggleCard = (index) => {
    const isExpanded = expandedCard === index;

    if (isExpanded) {
      Animated.parallel([
        Animated.spring(cardAnims[index], {
          toValue: 0,
          tension: 40,
          friction: 7,
          useNativeDriver: true,
        }),
        // Bounce out effect
        Animated.sequence([
          Animated.spring(cardPressAnims[index], {
            toValue: 1.08,
            tension: 100,
            friction: 5,
            useNativeDriver: true,
          }),
          Animated.spring(cardPressAnims[index], {
            toValue: 1,
            tension: 40,
            friction: 4,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
      setExpandedCard(null);
    } else {
      // Collapse all others with slight bounce
      cardAnims.forEach((anim, i) => {
        if (i !== index) {
          Animated.spring(anim, {
            toValue: 0,
            tension: 40,
            friction: 7,
            useNativeDriver: true,
          }).start();
        }
      });

      // Expand selected with enhanced animation
      setTimeout(() => {
        Animated.parallel([
          Animated.spring(cardAnims[index], {
            toValue: 1,
            tension: 35,
            friction: 6,
            useNativeDriver: true,
          }),
          // Pop effect
          Animated.sequence([
            Animated.spring(cardPressAnims[index], {
              toValue: 1.12,
              tension: 80,
              friction: 4,
              useNativeDriver: true,
            }),
            Animated.spring(cardPressAnims[index], {
              toValue: 1,
              tension: 40,
              friction: 5,
              useNativeDriver: true,
            }),
          ]),
        ]).start();
      }, 50);

      setExpandedCard(index);
    }
  };

  const toggleMenu = () => {
    if (menuVisible) {
      Animated.parallel([
        Animated.spring(menuAnim, {
          toValue: -320,
          tension: 50,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(menuAnim, {
          toValue: 0,
          tension: 50,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
    setMenuVisible(!menuVisible);
  };

  const cards = [
    {
      id: 0,
      title: 'חנות מוצרי קיטו שף',
      image: require('../cards/חנות.jpeg'),
      accent: '#DC2626',
      description: 'מוצרי קיטו איכותיים ומקצועיים לבישול קטוגני מושלם',
      screen: 'Shop',
    },
    {
      id: 1,
      title: 'תוכנית הליווי שומן הוא חבר',
      image: require('../cards/שומן.jpeg'),
      accent: '#DC2626',
      description: 'תוכנית ליווי אישית להצלחה באורח חיים קטוגני',
      screen: 'Coaching',
    },
    {
      id: 2,
      title: 'קורס בישול מצולם',
      image: require('../cards/קורסבישול.jpg'),
      accent: '#DC2626',
      description: 'קורס בישול קטוגני מקצועי עם עודד טלמור',
      screen: 'Courses',
    },
    {
      id: 3,
      title: 'ערב קיטו - ארוחת קיטו שף',
      image: require('../cards/ערבקיטו.jpg'),
      accent: '#DC2626',
      description: 'ערבי קיטו מיוחדים עם ארוחות גורמה קטוגניות',
      screen: 'Events',
    },
  ];

  const getCardTransform = (index, anim) => {
    const entranceAnim = cardEntranceAnims[index];
    const pressAnim = cardPressAnims[index];
    const rotateAnim = cardRotateAnims[index];

    return {
      opacity: entranceAnim,
      transform: [
        // Entrance slide up
        {
          translateY: entranceAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [60, 0],
          }),
        },
        // Scale on expand
        {
          scale: Animated.multiply(
            pressAnim,
            anim.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 1.05],
            })
          ),
        },
        // 3D tilt effect on press
        {
          rotateZ: rotateAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '-2deg'],
          }),
        },
      ],
      zIndex: expandedCard === index ? 100 : 1,
    };
  };

  const menuItems = [
    { icon: '🏠', label: 'בית' },
    { icon: '👤', label: 'פרופיל' },
    { icon: '📊', label: 'התקדמות' },
    { icon: '⚙️', label: 'הגדרות' },
    { icon: '💬', label: 'צור קשר' },
  ];

  if (!fontsLoaded) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#DC2626" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Overlay */}
      {menuVisible && (
        <Animated.View style={[styles.overlay, { opacity: overlayAnim }]}>
          <TouchableOpacity style={styles.overlayTouch} onPress={toggleMenu} activeOpacity={1} />
        </Animated.View>
      )}

      {/* Side Menu */}
      <Animated.View style={[styles.sideMenu, { transform: [{ translateX: menuAnim }] }]}>
        <View style={styles.menuContent}>
          <View style={styles.menuProfileSection}>
            <View style={styles.menuAvatar}>
              <Text style={styles.menuAvatarText}>עט</Text>
            </View>
            <Text style={styles.menuProfileName}>עודד טלמור</Text>
            <View style={styles.menuBadge}>
              <Text style={styles.menuBadgeText}>Premium</Text>
            </View>
          </View>

          <View style={styles.menuDivider} />

          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem} activeOpacity={0.7}>
              <Text style={styles.menuItemIcon}>{item.icon}</Text>
              <Text style={styles.menuItemLabel}>{item.label}</Text>
              <Text style={styles.menuItemArrow}>›</Text>
            </TouchableOpacity>
          ))}

          <View style={styles.menuFooter}>
            <Text style={styles.menuFooterText}>v1.0.0</Text>
          </View>
        </View>
      </Animated.View>

      {/* Header */}
      <Animated.View
        style={[
          {
            opacity: headerAnim,
            transform: [
              {
                translateY: headerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={['#FFFFFF', '#000000']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.header}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.headerButton}
            activeOpacity={0.7}
          >
            <View style={styles.backButtonWrapper}>
              <Text style={styles.backArrow}>‹</Text>
              <Text style={styles.backText}>חזרה</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.brandName}>KETO™ CHEF</Text>
            <Text style={styles.brandSubtitle}>by Oded Talmon</Text>
          </View>

          <TouchableOpacity onPress={toggleMenu} style={styles.headerButton} activeOpacity={0.7}>
            <View style={styles.menuIconWrapper}>
              <Text style={styles.menuText}>תפריט</Text>
              <View style={styles.menuIcon}>
                <View style={[styles.menuLine, { width: 22 }]} />
                <View style={[styles.menuLine, { width: 16 }]} />
                <View style={[styles.menuLine, { width: 22 }]} />
              </View>
            </View>
          </TouchableOpacity>
        </LinearGradient>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.heroTitle}>Keto Lifestyle</Text>
          <Text style={styles.heroSubtitle}>
            כל הדרכים לאורח חיים קטוגני:
          </Text>
        </Animated.View>

        {/* Cards Grid */}
        <View style={styles.cardSection}>
          <View style={styles.cardGrid}>
            {cards.map((card, index) => (
              <Animated.View
                key={card.id}
                style={[
                  styles.cardWrapper,
                  getCardTransform(index, cardAnims[index]),
                ]}
              >
                <TouchableOpacity
                  activeOpacity={1}
                  onPressIn={() => handlePressIn(index)}
                  onPressOut={() => handlePressOut(index)}
                  onPress={() => {
                    if (expandedCard === index && card.screen) {
                      navigation.navigate(card.screen);
                    } else {
                      toggleCard(index);
                    }
                  }}
                >
                  {/* Glow effect behind card */}
                  {expandedCard === index && (
                    <Animated.View
                      style={[
                        styles.cardGlow,
                        {
                          opacity: glowAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.4, 0.8],
                          }),
                          transform: [
                            {
                              scale: glowAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [1, 1.05],
                              }),
                            },
                          ],
                        },
                      ]}
                    />
                  )}
                  <View style={[styles.card, expandedCard === index && styles.cardExpanded]}>
                    <LinearGradient
                      colors={['#FFFFFF', '#000000']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 0, y: 1 }}
                      style={styles.cardGradient}
                    >
                      {/* Image Area */}
                      <View style={styles.cardImageArea}>
                        <Image
                          source={card.image}
                          style={styles.cardImage}
                          resizeMode="cover"
                        />
                      </View>

                      {/* Card Info */}
                      <View style={styles.cardInfo}>
                        <View style={[styles.cardAccentBar, { backgroundColor: '#DC2626' }]} />
                        <Text style={styles.cardTitle} numberOfLines={2}>{card.title}</Text>

                        {expandedCard === index && (
                          <View style={styles.cardExpandedContent}>
                            <Text style={styles.cardDesc}>{card.description}</Text>
                            <TouchableOpacity
                              style={[styles.cardCTA, { backgroundColor: '#DC2626' }]}
                              activeOpacity={0.8}
                            >
                              <Text style={styles.cardCTAText}>
                                {card.screen ? 'להיכנס →' : 'בקרוב'}
                              </Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    </LinearGradient>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          <Text style={styles.cardInstruction}>
            {expandedCard !== null ? 'לחץ שוב להיכנס' : 'לחץ על כרטיסיה לפרטים'}
          </Text>
        </View>

        {/* Help Section */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>המעדניה הקטוגנית</Text>
          <TouchableOpacity style={styles.helpButton} activeOpacity={0.8}>
            <Text style={styles.helpIcon}>👤</Text>
            <Text style={styles.helpText}>צריכים עזרה? אנחנו פה</Text>
            <Text style={styles.whatsappIcon}>💬</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 998,
  },
  overlayTouch: {
    flex: 1,
  },
  sideMenu: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 300,
    backgroundColor: '#FFF',
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 25,
  },
  menuContent: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 70 : 50,
  },
  menuProfileSection: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  menuAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1A1A2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  menuAvatarText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 1,
  },
  menuProfileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: 0.5,
  },
  menuBadge: {
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 5,
    backgroundColor: '#10B981',
    borderRadius: 20,
  },
  menuBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 30,
    marginBottom: 15,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 30,
    marginHorizontal: 15,
    marginBottom: 4,
    borderRadius: 12,
  },
  menuItemIcon: {
    fontSize: 22,
    marginRight: 16,
  },
  menuItemLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
    flex: 1,
  },
  menuItemArrow: {
    fontSize: 24,
    color: '#CCC',
    fontWeight: '300',
  },
  menuFooter: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  menuFooterText: {
    fontSize: 12,
    color: '#CCC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 70 : 55,
    paddingBottom: 20,
  },
  headerButton: {
    width: 60,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 32,
    color: '#000',
    fontWeight: '300',
    marginRight: 2,
    marginTop: -2,
  },
  backText: {
    fontSize: 12,
    color: '#000',
    fontWeight: '600',
  },
  menuIconWrapper: {
    alignItems: 'flex-end',
  },
  menuText: {
    fontSize: 12,
    color: '#FFF',
    marginBottom: 4,
    fontWeight: '600',
  },
  menuIcon: {
    width: 24,
    height: 18,
    justifyContent: 'space-between',
  },
  menuLine: {
    height: 2.5,
    backgroundColor: '#FFF',
    borderRadius: 2,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  brandName: {
    fontSize: 30,
    fontWeight: '700',
    fontFamily: 'CinzelDecorative_700Bold',
    color: '#DC2626',
    letterSpacing: 1.5,
  },
  brandSubtitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'CinzelDecorative_700Bold',
    color: '#FFF',
    fontStyle: 'normal',
    marginTop: 2,
    letterSpacing: 0.8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  heroSection: {
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 35,
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '700',
    fontFamily: 'CinzelDecorative_700Bold',
    color: 'rgba(0, 0, 0, 0.15)',
    fontStyle: 'normal',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginTop: -20,
    lineHeight: 32,
  },
  cardSection: {
    paddingHorizontal: 20,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginBottom: 20,
  },
  card: {
    width: '100%',
    height: CARD_HEIGHT,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardExpanded: {
    borderColor: '#DC2626',
    shadowColor: '#DC2626',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
  cardGlow: {
    position: 'absolute',
    top: -8,
    left: -8,
    right: -8,
    bottom: -8,
    borderRadius: 26,
    backgroundColor: '#DC2626',
    zIndex: -1,
  },
  cardGradient: {
    flex: 1,
  },
  cardImageArea: {
    flex: 0.6,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardInfo: {
    padding: 14,
    backgroundColor: 'transparent',
    flex: 0.4,
  },
  cardAccentBar: {
    width: 28,
    height: 3,
    borderRadius: 2,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.3,
    lineHeight: 20,
  },
  cardExpandedContent: {
    marginTop: 8,
  },
  cardDesc: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 16,
    marginBottom: 10,
  },
  cardCTA: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  cardCTAText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  cardInstruction: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginTop: 25,
    fontWeight: '500',
  },
  helpSection: {
    marginTop: 50,
    marginHorizontal: 20,
    paddingBottom: 20,
  },
  helpTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  helpIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  helpText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    flex: 1,
    textAlign: 'center',
  },
  whatsappIcon: {
    fontSize: 24,
    marginLeft: 12,
  },
});
