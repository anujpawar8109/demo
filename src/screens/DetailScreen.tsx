import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useRoute } from '@react-navigation/native';
import { screenWidth } from '../utils/Size';

const DetailScreen = () => {
  const { params }: any = useRoute();
  console.log(params);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#F2F2F2',
        width: '100%',
        alignSelf: 'center',
      }}
    >
      <ScrollView
        style={{ width: '92%', alignSelf: 'center' }}
        contentContainerStyle={{ paddingBottom: screenWidth * 0.3 }}
        showsVerticalScrollIndicator={false}
      >
        <Image source={{ uri: params?.image }} style={styles.thumbnail} />
        <Text style={styles.title}>{params?.title}</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: screenWidth * 0.04,
          }}
        >
          <Text style={styles.category}> {params?.category}</Text>
          <Text style={styles.category}>
            (⭐{params?.rating?.rate} | {params?.rating?.count} )
          </Text>
        </View>

        <Text style={styles.price}> ₹ {params?.price}</Text>
        <Text style={styles.description}>{params?.description?.trim()}</Text>
      </ScrollView>
      <View
        style={{
          position: 'absolute',
          backgroundColor: '#FFFFFF',
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          bottom: 0,
          paddingVertical: screenWidth * 0.04,
          paddingBottom: screenWidth * 0.1,
          borderTopLeftRadius: screenWidth * 0.04,
          borderTopRightRadius: screenWidth * 0.04,
        }}
      >
        <TouchableOpacity activeOpacity={0.8} style={styles.buttonContainer}>
          <Text style={styles.buttonTxt}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DetailScreen;

const styles = StyleSheet.create({
  thumbnail: {
    width: '100%',
    height: screenWidth * 0.8,
    resizeMode: 'stretch',
    alignSelf: 'center',
    marginVertical: screenWidth * 0.04,
  },
  content: {
    width: '70%',
  },
  title: {
    fontSize: screenWidth * 0.05,
    fontWeight: '700',
    color: '#000000',
  },
  price: {
    fontSize: screenWidth * 0.04,
    fontWeight: '400',
    color: '#000000',
    marginTop: screenWidth * 0.02,
  },
  category: {
    fontSize: screenWidth * 0.04,
    fontWeight: '500',
    color: '#000000',
    marginTop: screenWidth * 0.02,
  },
  description: {
    fontSize: screenWidth * 0.04,
    fontWeight: '400',
    color: '#5f5555ff',
    marginTop: screenWidth * 0.06,
  },
  buttonContainer: {
    width: '92%',
    height: screenWidth * 0.12,
    backgroundColor: '#000000',
    borderRadius: screenWidth * 0.03,
    // position: 'absolute',
    // bottom: screenWidth * 0.1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTxt: {
    fontSize: screenWidth * 0.04,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
