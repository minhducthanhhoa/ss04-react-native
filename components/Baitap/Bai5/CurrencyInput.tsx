import React from 'react'
import { View, Text, TextInput, StyleSheet } from 'react-native';

interface CurrencyInputProps {
  currency: 'VND' | 'USD'; 
  value: string; 
  onValueChange: (text: string) => void; 
}
export default function CurrencyInput({ currency, value, onValueChange }: CurrencyInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Số tiền ({currency})</Text>
      <TextInput
        style={styles.input}
        // Giá trị được truyền xuống từ component cha (state)
        value={value}
        // Gọi hàm xử lý từ component cha khi giá trị thay đổi
        onChangeText={onValueChange}
        keyboardType="numeric" // Chỉ cho phép nhập số
        placeholder={`Nhập số tiền ${currency}`}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '90%',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    backgroundColor: '#fff',
  },
});