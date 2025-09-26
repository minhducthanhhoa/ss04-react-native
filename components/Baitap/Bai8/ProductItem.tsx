import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

interface Product {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
}

interface ProductItemProps {
  product: Product;
  onAddToCart: (productId: string) => void; 
}
export default function ProductItem({ product, onAddToCart }: ProductItemProps) {
  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productPrice}>{product.priceDisplay}</Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => onAddToCart(product.id)} 
      >
        <Text style={styles.addButtonText}>THÊM VÀO GIỎ</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginVertical: 5,
    elevation: 2, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  infoContainer: {
    flex: 1,
    marginRight: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  productPrice: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#007aff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});