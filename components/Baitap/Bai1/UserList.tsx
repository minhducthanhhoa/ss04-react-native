import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import UserInfoCard from './UserInfoCard';

export default function UserList() {
    const users = [
    {
      id: 1,
      name: "Trần Văn An",
      avatarUrl: "https://i.pravatar.cc/150?u=1",
      email: "tran.an@example.com"
    },
    {
      id: 2,
      name: "Lý Thị Bình",
      avatarUrl: "https://i.pravatar.cc/150?u=2",
      email: "ly.binh@example.com"
    },
    
    {
        id: 3,
        name: "Lê Thị Thu",
        avatarUrl: "https://i.pravatar.cc/150?u=3",
        email: "le.thu@example.com"
    },
  ];
  return (
    <View style={styles.container}>
        <ScrollView style={styles.scrollContent}>
            <Text style={styles.header}>Danh sách người dùng</Text>

            {users.map(user => (
                <UserInfoCard 
                    key={user.id}
                    name={user.name}
                    avatarUrl={user.avatarUrl}
                    email={user.email}
                />
            ))}
        </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    marginLeft:400,
    marginRight:400,
    marginTop:100
  },
  scrollContent: {
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
});

