import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';

export default function Bai4() {
    const [email, setEmail] = useState('nguyea@gmail.com'); 
  const [password, setPassword] = useState('123456'); 

  const handleLogin = () => {
    Alert.alert(
      "Thông tin đăng nhập",
      `Email: ${email}\nMật khẩu: ${password}`,
      [
        { text: "OK" }
      ]
    );
    console.log('Nút đã được nhấn!'); 
  };

  return (
    <View style={styles.container}>
          
          <Text style={styles.header}>Đăng nhập</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email} 
            onChangeText={setEmail} 
          />
          
          <TextInput
            style={styles.input}
            placeholder="Mật khẩu"
            secureTextEntry={true} 
            value={password} 
            onChangeText={setPassword} 
          />
          
          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin} 
          >
            <Text style={styles.buttonText}>ĐĂNG NHẬP</Text>
          </TouchableOpacity>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent: "center",
    alignItems: 'center',
    paddingHorizontal: 30,
    backgroundColor: '#d7d2d2ff',
     maxWidth: 400,
     alignSelf: 'center'
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#2196F3', 
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});