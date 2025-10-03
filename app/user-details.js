import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useUser } from '../context/UserContext';

export default function UserDetails() {
  const { id } = useLocalSearchParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { users } = useUser();

  useEffect(() => {
    const foundUser = users.find(u => u.id === parseInt(id));
    
    if (foundUser) {
      setUser(foundUser);
      setLoading(false);
    } else {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(response => response.json())
        .then(data => {
          setUser(data);
          setLoading(false);
        })
        .catch(error => {
          console.log(error);
          setLoading(false);
        }); 
    }
  }, [id, users]);

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>User not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Personal Information</Text>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{user.name}</Text>
        
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>
        
        <Text style={styles.label}>Phone:</Text>
        <Text style={styles.value}>{user.phone}</Text>
        
        <Text style={styles.label}>Website:</Text>
        <Text style={styles.value}>{user.website}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Address</Text>
        <Text style={styles.label}>Street:</Text>
        <Text style={styles.value}>{user.address.street}</Text>
        
        <Text style={styles.label}>City:</Text>
        <Text style={styles.value}>{user.address.city}</Text>
        
        <Text style={styles.label}>Zipcode:</Text>
        <Text style={styles.value}>{user.address.zipcode}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Company</Text>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{user.company.name}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#f5f5f5' 
  },
  card: {
    backgroundColor: 'white',
    margin: 10,
    padding: 15,
    borderRadius: 10
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  label: { fontSize: 14, fontWeight: '600', color: '#666', marginTop: 5 },
  value: { fontSize: 16, color: '#333', marginBottom: 5 }
});