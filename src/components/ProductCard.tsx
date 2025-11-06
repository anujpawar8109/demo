import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { screenHeight, screenWidth } from '../utils/Size';
import { useNavigation } from '@react-navigation/native';

const ProductCard = ({ item }: any) => {
  const navigation: any = useNavigation();
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate('Detail', item)}
      style={styles.card}
    >
      <Image source={{ uri: item?.image }} style={styles.thumbnail} />
      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.title}>
          {item?.title}
        </Text>
        <Text style={styles.price}>₹{item?.price}</Text>
        <Text style={styles.category}>
          ⭐{item?.rating?.rate} | {item?.rating?.count}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    borderRadius: screenWidth * 0.04,
    marginBottom: screenWidth * 0.04,
    gap: screenWidth * 0.04,
    padding: screenWidth * 0.04,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#f2f2f2',
  },
  thumbnail: {
    width: screenWidth * 0.2,
    height: screenWidth * 0.2,
    resizeMode: 'contain',
  },
  content: {
    width: '70%',
  },
  title: {
    fontSize: screenWidth * 0.04,
    fontWeight: '700',
    color: '#000000',
  },
  price: {
    fontSize: screenWidth * 0.04,
    fontWeight: '400',
    color: '#000000',
  },
  category: {
    fontSize: screenWidth * 0.03,
    fontWeight: '400',
    color: '#000000',
  },
});
