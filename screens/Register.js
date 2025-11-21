import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';

export default function Register({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (!username || !email || !password || !address) {
      return Alert.alert('All fields are required');
    }

    const newUser = { username, email, password, address };
    await AsyncStorage.setItem('user', JSON.stringify(newUser));

    Alert.alert('Success', 'Registration successful! Please login.', [
      { text: 'OK', onPress: () => navigation.navigate('Login') },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Register</Text>

        <TextInput placeholder="Author Fullname" style={styles.input} value={username} onChangeText={setUsername} />
        <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />

        <View style={styles.passwordWrapper}>
          <TextInput
            placeholder="Password"
            style={[styles.input, { flex: 1, borderWidth: 0, marginBottom: 0 }]}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={24} color="#555" />
          </TouchableOpacity>
        </View>

        <TextInput placeholder="Address" style={styles.input} value={address} onChangeText={setAddress} />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', marginTop: 10, justifyContent:'center' }}>
          <Text>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={{ color: '#1e90ff', fontWeight: 'bold' }}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// Styles remain the same as before

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#f0f4f7', padding:20 },
  card: { width:'100%', backgroundColor:'#fff', borderRadius:15, padding:20, shadowColor:'#000', shadowOpacity:0.2, shadowOffset:{width:0,height:5}, shadowRadius:10, elevation:5 },
  title: { fontSize:24, fontWeight:'bold', marginBottom:20, textAlign:'center' },
  input: { borderWidth:1, borderColor:'#ccc', borderRadius:10, padding:10, marginBottom:15 },
  passwordWrapper: { flexDirection:'row', alignItems:'center', borderWidth:1, borderColor:'#ccc', borderRadius:10, paddingHorizontal:10, marginBottom:15, height:50 },
  button: { backgroundColor:'#1e90ff', padding:15, borderRadius:10, alignItems:'center' },
  buttonText: { color:'#fff', fontWeight:'bold' },
});
