import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { colors, spacing, radius } from '../theme';
import { categories, promos, foods } from '../data';

function Header() {
  return (
    <View style={styles.header}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
        style={styles.avatar}
      />
      <View style={{ flex: 1, marginLeft: spacing.md }}>
        <Text style={styles.hello}>Hello,</Text>
        <Text style={styles.name}>Jeson Roy</Text>
      </View>
      <TouchableOpacity style={styles.bell}>
        <Ionicons name="notifications-outline" size={22} color={colors.text} />
        <View style={styles.bellDot} />
      </TouchableOpacity>
    </View>
  );
}

function SearchBar() {
  return (
    <View style={styles.search}>
      <Ionicons name="search" size={18} color={colors.subtext} />
      <TextInput
        placeholder="Search location..."
        placeholderTextColor={colors.subtext}
        style={styles.searchInput}
      />
    </View>
  );
}

function PromoCard({ item }) {
  return (
    <View style={styles.promoCard}>
      <View style={{ flex: 1 }}>
        <Text style={styles.promoTitle}>{item.title}</Text>
        <Text style={styles.promoPrice}>{item.price}</Text>
        <TouchableOpacity style={styles.promoBtn}>
          <Text style={styles.promoBtnText}>Order Now</Text>
        </TouchableOpacity>
      </View>
      <Image source={{ uri: item.image }} style={styles.promoImg} />
    </View>
  );
}

function Category({ item, active }) {
  return (
    <View style={styles.categoryItem}>
      <View
        style={[
          styles.categoryIcon,
          active && { backgroundColor: colors.primarySoft },
        ]}
      >
        <FontAwesome5
          name={item.icon}
          size={18}
          color={active ? colors.primary : colors.subtext}
          solid
        />
      </View>
      <Text
        style={[
          styles.categoryLabel,
          active && { color: colors.primary, fontWeight: '600' },
        ]}
      >
        {item.label}
      </Text>
    </View>
  );
}

function FoodCard({ item, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.foodCard}
      onPress={onPress}
    >
      <Image source={{ uri: item.image }} style={styles.foodImg} />
      <Text style={styles.foodTitle}>{item.title}</Text>
      <Text style={styles.foodSub}>{item.subtitle}</Text>
      <View style={styles.foodMetaRow}>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={colors.star} />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
        <View style={styles.pricePill}>
          <Text style={styles.pricePillText}>${item.price.toFixed(2)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: spacing.xl }}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <View style={{ paddingHorizontal: spacing.lg }}>
          <SearchBar />

          <View style={styles.promoRow}>
            {promos.map((p) => (
              <PromoCard key={p.id} item={p} />
            ))}
          </View>

          <View style={styles.categoriesRow}>
            {categories.map((c, i) => (
              <Category key={c.id} item={c} active={i === 1} />
            ))}
          </View>

          <FlatList
            data={foods}
            keyExtractor={(it) => it.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <FoodCard
                item={item}
                onPress={() =>
                  navigation.navigate('ProductDetail', { id: item.id })
                }
              />
            )}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  hello: { color: colors.subtext, fontSize: 12 },
  name: { color: colors.text, fontSize: 16, fontWeight: '700' },
  bell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F6F8',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: '#fff',
  },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F6F8',
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    color: colors.text,
    fontSize: 14,
  },

  promoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  promoCard: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginHorizontal: spacing.xs,
    alignItems: 'center',
  },
  promoTitle: { color: colors.text, fontWeight: '700', fontSize: 13 },
  promoPrice: {
    color: colors.primary,
    fontWeight: '700',
    marginTop: 2,
    fontSize: 13,
  },
  promoBtn: {
    marginTop: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  promoBtnText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  promoImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginLeft: spacing.sm,
  },

  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  categoryItem: { alignItems: 'center', flex: 1 },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F6F6F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryLabel: {
    marginTop: spacing.xs,
    fontSize: 11,
    color: colors.subtext,
  },

  foodCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: radius.md,
    padding: spacing.sm,
    marginTop: spacing.lg,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  foodImg: {
    width: '100%',
    height: 110,
    borderRadius: radius.sm,
    backgroundColor: '#eee',
  },
  foodTitle: {
    marginTop: spacing.sm,
    fontWeight: '700',
    color: colors.text,
    fontSize: 13,
  },
  foodSub: { color: colors.subtext, fontSize: 11, marginTop: 2 },
  foodMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: {
    marginLeft: 4,
    fontSize: 11,
    color: colors.text,
    fontWeight: '600',
  },
  pricePill: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  pricePillText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
});
