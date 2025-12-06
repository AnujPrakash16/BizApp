// src/screens/HomeScreen.js
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    ImageBackground, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import BUSINESS_DATA from '../data/bData';

export default function HomeScreen({ navigation }) {
  
  const handleCall = () => {
    Linking.openURL(`tel:${BUSINESS_DATA.contact.phone}`);
  };
  
  const handleWhatsApp = () => {
    Linking.openURL(`whatsapp://send?phone=${BUSINESS_DATA.contact.whatsapp}`);
  };
  
  const handleEmail = () => {
    Linking.openURL(`mailto:${BUSINESS_DATA.contact.email}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800' }}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <View style={styles.heroOverlay}>
          <Text style={styles.businessName}>{BUSINESS_DATA.name}</Text>
          <Text style={styles.tagline}>{BUSINESS_DATA.tagline}</Text>
        </View>
      </ImageBackground>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
          <Ionicons name="call" size={24} color={COLORS.white} />
          <Text style={styles.actionText}>Call</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleWhatsApp}>
          <Ionicons name="logo-whatsapp" size={24} color={COLORS.white} />
          <Text style={styles.actionText}>WhatsApp</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleEmail}>
          <Ionicons name="mail" size={24} color={COLORS.white} />
          <Text style={styles.actionText}>Email</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => navigation.navigate('Contact')}
        >
          <Ionicons name="location" size={24} color={COLORS.white} />
          <Text style={styles.actionText}>Visit</Text>
        </TouchableOpacity>
      </View>

      {/* Welcome Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Welcome</Text>
        <Text style={styles.sectionText}>{BUSINESS_DATA.description}</Text>
      </View>

      {/* Services Preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Services</Text>
        {BUSINESS_DATA.services.slice(0, 3).map((service) => (
          <View key={service.id} style={styles.serviceCard}>
            <Ionicons name={service.icon} size={32} color={COLORS.primary} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.servicePrice}>{service.price}</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity 
          style={styles.viewAllButton}
          onPress={() => navigation.navigate('Services')}
        >
          <Text style={styles.viewAllText}>View All Services</Text>
          <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Hours */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Opening Hours</Text>
        <View style={styles.hoursRow}>
          <Text style={styles.hoursLabel}>Weekdays:</Text>
          <Text style={styles.hoursValue}>{BUSINESS_DATA.hours.weekdays}</Text>
        </View>
        <View style={styles.hoursRow}>
          <Text style={styles.hoursLabel}>Weekend:</Text>
          <Text style={styles.hoursValue}>{BUSINESS_DATA.hours.weekend}</Text>
        </View>
        <View style={styles.hoursRow}>
          <Text style={styles.hoursLabel}>Sunday:</Text>
          <Text style={styles.hoursValue}>{BUSINESS_DATA.hours.sunday}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  hero: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImage: {
    resizeMode: 'cover',
  },
  heroOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SIZES.padding,
  },
  businessName: {
    fontSize: SIZES.xxlarge,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SIZES.base,
  },
  tagline: {
    fontSize: SIZES.large,
    color: COLORS.white,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
    marginTop: -30,
    marginHorizontal: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.base,
    borderRadius: SIZES.borderRadius,
    minWidth: 70,
  },
  actionText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    marginTop: SIZES.base / 2,
  },
  section: {
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
    marginTop: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  sectionText: {
    fontSize: SIZES.medium,
    color: COLORS.textLight,
    lineHeight: 24,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.gray,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.base,
  },
  serviceInfo: {
    marginLeft: SIZES.padding,
    flex: 1,
  },
  serviceTitle: {
    fontSize: SIZES.medium,
    fontWeight: '600',
    color: COLORS.text,
  },
  servicePrice: {
    fontSize: SIZES.medium,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginTop: SIZES.base / 2,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SIZES.padding,
    marginTop: SIZES.base,
  },
  viewAllText: {
    fontSize: SIZES.medium,
    color: COLORS.primary,
    fontWeight: '600',
    marginRight: SIZES.base,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SIZES.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  hoursLabel: {
    fontSize: SIZES.medium,
    color: COLORS.text,
    fontWeight: '600',
  },
  hoursValue: {
    fontSize: SIZES.medium,
    color: COLORS.textLight,
  },
});