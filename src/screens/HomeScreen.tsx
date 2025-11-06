import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { screenWidth } from '../utils/Size';

const HomeScreen = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProduct, setFilteredProduct] = useState<any[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [seachText, setSearchText] = useState<string>('');
  const fetchDummyData = async () => {
    setIsLoading(true);
    try {
      const resp = await axios.get('https://fakestoreapi.com/products');
      console.log('<<<< RES >>>>', resp);
      setProducts(resp?.data);
    } catch (error) {
      console.log('<<<<< Erorr >>>>>', JSON.stringify(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDummyData();
  }, []);

  const timerRef: any = useRef(null);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      const filtered = products?.filter(item =>
        item?.title
          ?.toString()
          ?.toLowerCase()
          .includes(seachText.toLowerCase()),
      );
      setFilteredProduct(filtered);
    }, 1000);

    return () => clearTimeout(timerRef.current);
  }, [seachText, products]);

  return (
    <View
      style={{
        marginHorizontal: screenWidth * 0.05,
        flex: 1,
        backgroundColor: '#F2F2F2',
        marginVertical: screenWidth * 0.05,
      }}
    >
      <TextInput
        style={{
          width: '100%',
          height: screenWidth * 0.12,
          borderWidth: 1,
          borderRadius: screenWidth * 0.03,
          marginBottom: screenWidth * 0.04,
          paddingHorizontal: screenWidth * 0.05,
          backgroundColor: '#FFFFFF',
          borderColor: '#ccc',
          fontSize: screenWidth * 0.04,
          fontWeight: '500',
          color: '#000000',
        }}
        placeholder="Search here"
        placeholderTextColor={'#000000'}
        value={seachText}
        onChangeText={text => setSearchText(text)}
      />
      {isLoading ? (
        <ActivityIndicator
          size={screenWidth * 0.1}
          color={'#000000'}
          style={{ marginTop: 250 }}
        />
      ) : (
        <FlatList
          data={filteredProduct ? filteredProduct : products}
          renderItem={({ item }) => <ProductCard item={item} />}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
