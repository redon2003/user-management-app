import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useUser } from '../context/UserContext';

export default function UserList() {
  const [search, setSearch] = useState('');
  const router = useRouter();
  const { users, loading } = useUser();

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const renderUserItem = ({ item }) => (
    <View style={styles.userCard}>
      <TouchableOpacity 
        style={styles.userInfo}
        onPress={() => router.push(`/user-details?id=${item.id}`)}
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.company}>{item.company?.name || "No Company"}</Text>
      </TouchableOpacity>
      
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => router.push(`/edit-user?id=${item.id}`)}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );


  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search users..."
        value={search}
        onChangeText={setSearch}
      />

      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => router.push("/add-user")}
      >
        <Text style={styles.buttonText}>Add New User</Text>
      </TouchableOpacity>

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderUserItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No users found</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#f5f5f5' 
  },
  search: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  addButton: {
    backgroundColor: 'hsla(143, 93%, 16%, 1.00)',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  userCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: 'hsla(143, 93%, 16%, 1.00)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  userInfo: {
    flex: 1,
  },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  email: { fontSize: 14, color: '#666', marginBottom: 5 },
  company: { fontSize: 14, color: '#888' },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 50
  },
  actions: {
    flexDirection: 'row',
    gap: 10
  },
  editButton: {
    backgroundColor: '#ffbb00ff',
    padding: 16,
    borderRadius: 6,
  },
  editButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  }
});