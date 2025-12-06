import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, View } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import BUSINESS_DATA from '../data/bData';

const { width } = Dimensions.get('window');

export default function GalleryScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.grid}>
        {BUSINESS_DATA.gallery.map((image, index) => (
          <Image
            key={index}
            source={{ uri: image }}
            style={styles.image}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  grid: {
    padding: SIZES.base,
  },
  image: {
    width: width - (SIZES.base * 2),
    height: 250,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.base,
  },
});