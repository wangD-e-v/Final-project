import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView, Alert, Platform, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';

export default function Profile({ user, setUser }) {
  const [username, setUsername] = useState(user.username);
  const [address, setAddress] = useState(user.address);
  const [bio, setBio] = useState(user.bio || '');
  const [profileImage, setProfileImage] = useState(require('../assets/profile.png'));
  const [editing, setEditing] = useState(false);

  // Pick new profile image
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setProfileImage({ uri: result.assets[0].uri });
    }
  };

  // Save edited profile (preserve login credentials)
  const handleSave = async () => {
    const updatedUser = {
      username,
      email: user.email,
      password: user.password,
      address,
      bio,
    };
    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    await AsyncStorage.setItem('sessionUser', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditing(false);
  };

  // Logout confirmation
  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('sessionUser');
            setUser(null);
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.cardWrapper}>
        <View style={styles.card}>
          {/* Profile Image */}
          <View style={styles.profileContainer}>
            <Image source={profileImage} style={styles.profileImage} />
            <TouchableOpacity style={styles.editIcon} onPress={pickImage}>
              <MaterialIcons name="edit" size={22} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Name */}
          <Text style={styles.label}>Author</Text>
          {editing ? (
            <TextInput style={styles.input} value={username} onChangeText={setUsername} />
          ) : (
            <Text style={styles.text}>{username}</Text>
          )}

          {/* Email */}
          <Text style={styles.label}>Email</Text>
          <Text style={styles.text}>{user.email}</Text>

          {/* Submitted To */}
          <Text style={styles.label}>Submitted To</Text>
          <Text style={styles.text}>Jay Ian F. Florenosos</Text>

          {/* Address */}
          <Text style={styles.label}>Address</Text>
          {editing ? (
            <TextInput style={styles.input} value={address} onChangeText={setAddress} />
          ) : (
            <Text style={styles.text}>{address}</Text>
          )}

          {/* Bio */}
          <Text style={styles.label}>Bio</Text>
          {editing ? (
            <TextInput
              style={[styles.input, { height: 100 }]}
              value={bio}
              onChangeText={setBio}
              multiline
              numberOfLines={4}
            />
          ) : (
            <View style={styles.bioContainer}>
              <Text style={styles.bioText}>{bio || 'No bio available.'}</Text>
            </View>
          )}

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, editing ? styles.saveButton : styles.editButton]}
              onPress={editing ? handleSave : () => setEditing(true)}
            >
              <Text style={styles.buttonText}>{editing ? 'Save' : 'Edit Profile'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
              <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 40, // safe top padding for punch-hole
    backgroundColor: '#f0f4f7',
  },
  cardWrapper: {
    width: '100%',
    borderRadius: 20,
    padding: 2,
    backgroundColor: '#1e90ff',
    shadowColor: '#00f0ff',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
  },
  profileContainer: {
    alignSelf: 'center',
    position: 'relative',
    marginBottom: 15,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#1e90ff',
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: -5,
    backgroundColor: '#1e90ff',
    borderRadius: 20,
    padding: 5,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 12,
    color: '#333',
  },
  text: {
    marginBottom: 8,
    fontSize: 16,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    padding: 10,
    borderRadius: 10,
    width: '100%',
    fontSize: 16,
  },
  bioContainer: {
    borderWidth: 1,
    borderColor: '#1e90ff',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#f0f8ff',
    marginBottom: 10,
  },
  bioText: {
    fontSize: 16,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  button: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  editButton: {
    backgroundColor: '#1e90ff',
  },
  saveButton: {
    backgroundColor: '#28a745',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
