import React, { useState } from 'react'
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList 
} from 'react-native';

import ProductItem from './ProductItem'; 

interface Product {
  id: string;
  name: string;
  price: number; 
  priceDisplay: string;
}

interface CartItem {
  product: Product;
  quantity: number; 
}

const INITIAL_PRODUCTS: Product[] = [
  { id: 'p1', name: 'iPhone 15 Pro', price: 25000000, priceDisplay: '25.000.000đ' }, //
  { id: 'p2', name: 'MacBook Air M3', price: 32000000, priceDisplay: '32.000.000đ' },
  { id: 'p3', name: 'Apple Watch Series 9', price: 11000000, priceDisplay: '11.000.000đ' },
  { id: 'p4', name: 'AirPods Pro 2', price: 6000000, priceDisplay: '6.000.000đ' },
];

export default function ShopScreen() {
    const [cart, setCart] = useState<CartItem[]>([]);

  const totalItemCount = cart.reduce((total, item) => total + item.quantity, 0); 

  const handleAddToCart = (productId: string) => {
    const existingItemIndex = cart.findIndex(item => item.product.id === productId);

    if (existingItemIndex > -1) {
      setCart(prevCart => {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += 1;
        return updatedCart;
      });

    } else {
      const productToAdd = INITIAL_PRODUCTS.find(p => p.id === productId);

      if (productToAdd) {
        const newItem: CartItem = {
          product: productToAdd,
          quantity: 1,
        };
        setCart(prevCart => [...prevCart, newItem]);
      }
    }
  };
  return (
    <View style={styles.container}>
        <Text style={styles.cartHeader}>
          Số mặt hàng trong giỏ: {totalItemCount}
        </Text>

        <FlatList
          data={INITIAL_PRODUCTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductItem
              product={item}
              onAddToCart={handleAddToCart} 
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      </View>
  )
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5f5f5',
    justifyContent: "center",
    alignItems: "center"
  },
  cartHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#333',
  },
  listContent: {
    paddingBottom: 20,
  },
});