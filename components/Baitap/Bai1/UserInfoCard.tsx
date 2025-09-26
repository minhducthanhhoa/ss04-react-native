import React from 'react'
import { View, Text, Image, StyleSheet } from 'react-native';

interface UserInfoCardProps {
  name: string;
  avatarUrl: string;
  email: string;
}

export default function UserInfoCard({ name, avatarUrl, email }: UserInfoCardProps) {
  return (
    <View style={styles.card}>
      <Image 
        source={{ uri: avatarUrl }} 
        style={styles.avatar} 
      />
      
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,

     boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)', 
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30, 
    marginRight: 15,
    overflow: 'hidden', 
  },
  infoContainer: {
    flex: 1, 
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  email: {
    fontSize: 14,
    color: '#777',
    marginTop: 2,
  },
});