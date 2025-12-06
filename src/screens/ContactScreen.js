import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { COLORS, SIZES } from '../constants/theme';
import BUSINESS_DATA from '../data/bData';

export default function ContactScreen() {
  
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
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: BUSINESS_DATA.contact.coordinates.latitude,
          longitude: BUSINESS_DATA.contact.coordinates.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={BUSINESS_DATA.contact.coordinates}
          title={BUSINESS_DATA.name}
        />
      </MapView>
      
      <View style={styles.content}>
        <Text style={styles.title}>Get in Touch</Text>
        
        <TouchableOpacity style={styles.contactButton} onPress={handleCall}>
          <Ionicons name="call" size={24} color={COLORS.primary} />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Phone</Text>
            <Text style={styles.contactValue}>{BUSINESS_DATA.contact.phone}</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.contactButton} onPress={handleWhatsApp}>
          <Ionicons name="logo-whatsapp" size={24} color={COLORS.primary} />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>WhatsApp</Text>
            <Text style={styles.contactValue}>{BUSINESS_DATA.contact.whatsapp}</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.contactButton} onPress={handleEmail}>
          <Ionicons name="mail" size={24} color={COLORS.primary} />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>{BUSINESS_DATA.contact.email}</Text>
          </View>
        </TouchableOpacity>
        
        <View style={styles.addressSection}>
          <Ionicons name="location" size={24} color={COLORS.primary} />
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Address</Text>
            <Text style={styles.contactValue}>{BUSINESS_DATA.contact.address}</Text>
          </View>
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
  map: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: SIZES.padding,
  },
  title: {
    fontSize: SIZES.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.base,
    elevation: 2,
  },
  contactInfo: {
    marginLeft: SIZES.padding,
  },
  contactLabel: {
    fontSize: SIZES.small,
    color: COLORS.textLight,
  },
  contactValue: {
    fontSize: SIZES.medium,
    color: COLORS.text,
    fontWeight: '600',
    marginTop: 2,
  },
  addressSection: {
    flexDirection: 'row',
    padding: SIZES.padding,
    backgroundColor: COLORS.gray,
    borderRadius: SIZES.borderRadius,
    marginTop: SIZES.base,
  },
});