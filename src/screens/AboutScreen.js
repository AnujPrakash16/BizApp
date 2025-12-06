import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import BUSINESS_DATA from '../data/bData';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800' }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.title}>About {BUSINESS_DATA.name}</Text>
        <Text style={styles.text}>{BUSINESS_DATA.description}</Text>
        
        <Text style={styles.subtitle}>Why Choose Us</Text>
        <Text style={styles.text}>• Professional Service</Text>
        <Text style={styles.text}>• Experienced Team</Text>
        <Text style={styles.text}>• Customer Satisfaction Guaranteed</Text>
        <Text style={styles.text}>• Affordable Prices</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: 200,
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
  subtitle: {
    fontSize: SIZES.large,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SIZES.padding,
    marginBottom: SIZES.base,
  },
  text: {
    fontSize: SIZES.medium,
    color: COLORS.textLight,
    lineHeight: 24,
    marginBottom: SIZES.base,
  },
});