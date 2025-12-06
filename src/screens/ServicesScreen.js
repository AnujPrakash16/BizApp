import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import BUSINESS_DATA from '../data/bData';

export default function ServicesScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Our Services</Text>
      </View>
      
      {BUSINESS_DATA.services.map((service) => (
        <View key={service.id} style={styles.serviceCard}>
          <Ionicons name={service.icon} size={40} color={COLORS.primary} />
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceName}>{service.title}</Text>
            <Text style={styles.serviceDesc}>{service.description}</Text>
            <Text style={styles.servicePrice}>{service.price}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SIZES.padding,
    backgroundColor: COLORS.primary,
  },
  title: {
    fontSize: SIZES.xlarge,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  serviceCard: {
    flexDirection: 'row',
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
    marginTop: SIZES.base,
    marginHorizontal: SIZES.base,
    borderRadius: SIZES.borderRadius,
    elevation: 2,
  },
  serviceInfo: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  serviceName: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.base / 2,
  },
  serviceDesc: {
    fontSize: SIZES.medium,
    color: COLORS.textLight,
    marginBottom: SIZES.base,
  },
  servicePrice: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});