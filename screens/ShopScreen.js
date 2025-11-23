import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { shopCategories } from '../data/business';

const { width } = Dimensions.get('window');

export default function ShopScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const ProductCard = ({ product, index }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const rotateY = useRef(new Animated.Value(0)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    }, []);

    const handlePressIn = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 0.95,
          useNativeDriver: true,
        }),
        Animated.timing(rotateY, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const handlePressOut = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(rotateY, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const rotateYInterpolate = rotateY.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '5deg'],
    });

    const perspective = 1000;

    return (
      <Animated.View
        style={[
          styles.productCardWrapper,
          {
            opacity: opacityAnim,
            transform: [
              { scale: scaleAnim },
              { perspective },
              { rotateY: rotateYInterpolate },
            ],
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
            colors={['#1a1a2e', '#16213e']}
            style={styles.productCard}
          >
            <View style={styles.productEmojiContainer}>
              <Text style={styles.productEmoji}>{product.image}</Text>
              <LinearGradient
                colors={['#8b5cf6', '#6366f1']}
                style={styles.productEmojiGradient}
              />
            </View>
            <Text style={styles.productName}>{product.name}</Text>
            <View style={styles.productPriceContainer}>
              <Text style={styles.productPrice}>{product.price}₪</Text>
            </View>
            <TouchableOpacity style={styles.addToCartButton}>
              <Text style={styles.addToCartText}>הוסף לעגלה</Text>
            </TouchableOpacity>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const CategoryCard = ({ category, index }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }).start();
    }, []);

    const handlePress = () => {
      setSelectedCategory(selectedCategory === category.id ? null : category.id);
    };

    const isSelected = selectedCategory === category.id;

    return (
      <Animated.View
        style={[
          styles.categoryCardWrapper,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePress}
          style={styles.categoryCard}
        >
          <LinearGradient
            colors={isSelected ? ['#8b5cf6', '#6366f1'] : ['#1a1a2e', '#16213e']}
            style={styles.categoryGradient}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={styles.categoryName}>{category.name}</Text>
            <Text style={styles.categoryDescription} numberOfLines={2}>
              {category.description}
            </Text>
            {isSelected && (
              <View style={styles.selectedIndicator}>
                <Text style={styles.selectedText}>✓</Text>
              </View>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const selectedCategoryData = shopCategories.find(c => c.id === selectedCategory);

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
        <Text style={styles.headerTitle}>המעדניה הקטוגנית</Text>
        <Text style={styles.headerSubtitle}>משלוחים לשרון וגוש דן</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>קטגוריות</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={shopCategories}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <CategoryCard category={item} index={index} />
            )}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {selectedCategoryData && (
          <View style={styles.productsSection}>
            <View style={styles.productsHeader}>
              <Text style={styles.productsTitle}>{selectedCategoryData.name}</Text>
              <TouchableOpacity onPress={() => setSelectedCategory(null)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={selectedCategoryData.products}
              numColumns={2}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => (
                <ProductCard product={item} index={index} />
              )}
              contentContainerStyle={styles.productsList}
              scrollEnabled={false}
            />
          </View>
        )}

        {!selectedCategory && (
          <View style={styles.placeholderSection}>
            <Text style={styles.placeholderEmoji}>🛒</Text>
            <Text style={styles.placeholderText}>בחר קטגוריה כדי לראות מוצרים</Text>
          </View>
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
  categoriesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'right',
  },
  categoriesList: {
    paddingRight: 10,
  },
  categoryCardWrapper: {
    marginRight: 15,
    width: 160,
  },
  categoryCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  categoryGradient: {
    padding: 20,
    alignItems: 'center',
    minHeight: 180,
    justifyContent: 'center',
  },
  categoryIcon: {
    fontSize: 50,
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  categoryDescription: {
    fontSize: 13,
    color: '#d1d5db',
    textAlign: 'center',
    lineHeight: 18,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  productsSection: {
    padding: 20,
  },
  productsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  productsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    fontSize: 28,
    color: '#a78bfa',
    fontWeight: '300',
  },
  productsList: {
    paddingBottom: 20,
  },
  productCardWrapper: {
    width: (width - 60) / 2,
    marginBottom: 15,
    marginHorizontal: 5,
  },
  productCard: {
    borderRadius: 20,
    padding: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
  },
  productEmojiContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 12,
  },
  productEmoji: {
    fontSize: 60,
    zIndex: 2,
  },
  productEmojiGradient: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    opacity: 0.3,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  productPriceContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  productPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#a78bfa',
  },
  addToCartButton: {
    backgroundColor: 'rgba(139, 92, 246, 0.3)',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#8b5cf6',
  },
  addToCartText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
  },
  placeholderSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  placeholderEmoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  placeholderText: {
    fontSize: 18,
    color: '#9ca3af',
    textAlign: 'center',
  },
});

