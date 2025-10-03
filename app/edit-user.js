import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { useUser } from '../context/UserContext';

export default function EditUser() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { users, updateUser } = useUser();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    company: '',
    street: '',
    city: '',
    zipcode: ''
  });

  useEffect(() => {
    const user = users.find(u => u.id == id);
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        website: user.website || '',
        company: user.company?.name || '',
        street: user.address?.street || '',
        city: user.address?.city || '',
        zipcode: user.address?.zipcode || ''
      });
    }
  }, [id, users]);

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUpdate = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }

    if (!formData.email.trim()) {
      Alert.alert('Error', 'Please enter an email');
      return;
    }

    const updatedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      website: formData.website.trim(),
      company: {
        name: formData.company.trim()
      },
      address: {
        street: formData.street.trim(),
        city: formData.city.trim(),
        zipcode: formData.zipcode.trim()
      }
    };

    updateUser(parseInt(id), updatedData);
    
    Alert.alert('Success', 'User updated successfully!');
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Edit User Information</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Full Name *"
        value={formData.name}
        onChangeText={(value) => handleChange('name', value)}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Email Address *"
        value={formData.email}
        onChangeText={(value) => handleChange('email', value)}
        keyboardType="email-address"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={formData.phone}
        onChangeText={(value) => handleChange('phone', value)}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Website"
        value={formData.website}
        onChangeText={(value) => handleChange('website', value)}
      />

      <Text style={styles.sectionTitle}>Company</Text>
      <TextInput
        style={styles.input}
        placeholder="Company Name"
        value={formData.company}
        onChangeText={(value) => handleChange('company', value)}
      />

      <Text style={styles.sectionTitle}>Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Street"
        value={formData.street}
        onChangeText={(value) => handleChange('street', value)}
      />

      <TextInput
        style={styles.input}
        placeholder="City"
        value={formData.city}
        onChangeText={(value) => handleChange('city', value)}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Zipcode"
        value={formData.zipcode}
        onChangeText={(value) => handleChange('zipcode', value)}
        keyboardType="numeric"
      />

      <Text style={styles.note}>* Required fields</Text>

      <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update User</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 15,
    color: '#333'
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  note: {
    color: '#666',
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center'
  },
  updateButton: {
    backgroundColor: '#FFA500',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});