import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../theme';
import { cartItems as initial } from '../data';

function QtyControl({ qty, onInc, onDec }) {
  return (
    <View style={styles.qtyCol}>
      <TouchableOpacity onPress={onDec} style={styles.qtyBtn}>
        <Ionicons name="remove" size={14} color={colors.subtext} />
      </TouchableOpacity>
      <Text style={styles.qtyText}>{String(qty).padStart(2, '0')}</Text>
      <TouchableOpacity onPress={onInc} style={styles.qtyBtn}>
        <Ionicons name="add" size={14} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

function CartRow({ item, onInc, onDec }) {
  return (
    <View style={styles.row}>
      <Image source={{ uri: item.image }} style={styles.thumb} />
      <View style={{ flex: 1, marginLeft: spacing.md }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.sub}>{item.subtitle}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={colors.star} />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>
      <QtyControl qty={item.qty} onInc={onInc} onDec={onDec} />
    </View>
  );
}

export default function CartScreen({ navigation }) {
  const [items, setItems] = useState(initial);

  const subtotal = useMemo(
    () => items.reduce((s, it) => s + it.price * it.qty, 0),
    [items]
  );
  const shipping = 0;
  const total = subtotal + shipping;

  const update = (id, delta) =>
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it
      )
    );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => navigation.canGoBack() && navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="bag-outline" size={20} color={colors.text} />
          <View style={styles.bagDot} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => (
          <CartRow
            item={item}
            onInc={() => update(item.id, +1)}
            onDec={() => update(item.id, -1)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
      />

      <View style={styles.summary}>
        <SummaryLine label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
        <SummaryLine
          label="Shipping Chost"
          value={`$${shipping.toFixed(1)}`}
        />
        <View style={styles.divider} />
        <SummaryLine
          label="Total Cost"
          value={`$${total.toFixed(2)}`}
          bold
        />
        <TouchableOpacity style={styles.checkout}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function SummaryLine({ label, value, bold }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, bold && styles.summaryBold]}>
        {label}
      </Text>
      <Text
        style={[
          styles.summaryValue,
          bold && { color: colors.text, fontWeight: '700' },
        ]}
      >
        {value}
      </Text>
    </View>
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
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F6F8',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  bagDot: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: '#fff',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: radius.md,
    padding: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  thumb: {
    width: 60,
    height: 60,
    borderRadius: radius.sm,
    backgroundColor: '#eee',
  },
  title: { fontSize: 14, fontWeight: '700', color: colors.text },
  sub: { fontSize: 12, color: colors.subtext, marginTop: 2 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  ratingText: {
    marginLeft: 4,
    fontSize: 11,
    color: colors.text,
    fontWeight: '600',
  },

  qtyCol: { alignItems: 'center', justifyContent: 'space-between', height: 60 },
  qtyBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F6F8',
  },
  qtyText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },

  summary: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: '#fff',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: { color: colors.subtext, fontSize: 13 },
  summaryValue: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  summaryBold: { color: colors.text, fontWeight: '700' },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },

  checkout: {
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
