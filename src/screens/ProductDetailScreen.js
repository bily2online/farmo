import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../theme';
import { foods } from '../data';

export default function ProductDetailScreen({ route, navigation }) {
  const id = route?.params?.id ?? 'f1';
  const product = foods.find((f) => f.id === id) ?? foods[0];

  const [qty, setQty] = useState(1);
  const [favorite, setFavorite] = useState(false);

  const unit = product.price * 9.6; // mockup shows $240 for 01 Cheese Burger
  const total = unit * qty;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => navigation.canGoBack() && navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setFavorite((f) => !f)}
        >
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={20}
            color={favorite ? colors.primary : colors.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xl * 2 }}
      >
        <View style={styles.heroWrap}>
          <View style={styles.heroBlob} />
          <Image source={{ uri: product.image }} style={styles.heroImg} />
        </View>

        <View style={styles.body}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.priceRow}>
            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={[styles.qtyBtn, { backgroundColor: colors.primarySoft }]}
                onPress={() => setQty((q) => q + 1)}
              >
                <Ionicons name="add" size={16} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.qtyText}>
                {String(qty).padStart(2, '0')}
              </Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQty((q) => Math.max(1, q - 1))}
              >
                <Ionicons name="remove" size={16} color={colors.subtext} />
              </TouchableOpacity>
            </View>
            <Text style={styles.price}>${total.toFixed(0)}</Text>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.heart}>
              <Ionicons
                name={favorite ? 'heart' : 'heart-outline'}
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.cta, styles.ctaOutline]}>
              <Text style={[styles.ctaText, { color: colors.primary }]}>
                Add to cart
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.cta, styles.ctaFilled]}>
              <Text style={[styles.ctaText, { color: '#fff' }]}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const HERO = 320;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFFAA',
  },

  heroWrap: {
    height: HERO,
    backgroundColor: colors.screenTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBlob: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#FFE1C2',
  },
  heroImg: {
    width: 260,
    height: 260,
    borderRadius: 130,
  },

  body: {
    padding: spacing.lg,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  description: {
    marginTop: spacing.md,
    color: colors.subtext,
    fontSize: 13,
    lineHeight: 20,
  },

  priceRow: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F6F8',
  },
  qtyText: {
    marginHorizontal: spacing.md,
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  price: { fontSize: 22, fontWeight: '700', color: colors.text },

  actionsRow: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
  },
  heart: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  cta: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  ctaOutline: {
    backgroundColor: colors.primarySoft,
  },
  ctaFilled: {
    backgroundColor: colors.primary,
  },
  ctaText: { fontWeight: '700', fontSize: 14 },
});
