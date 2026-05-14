import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  KeyboardAvoidingView, Platform, TouchableOpacity,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import ErrorBox from '../components/ErrorBox';

export default function RegisterScreen({ navigation }) {
  const { register, error, clearError } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!name.trim() || name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email.trim())) errs.email = 'Enter a valid email';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 8) errs.password = 'At least 8 characters';
    else if (!/[A-Z]/.test(password)) errs.password = 'Must include an uppercase letter';
    else if (!/[0-9]/.test(password)) errs.password = 'Must include a number';
    else if (!/[@$!%*?&]/.test(password)) errs.password = 'Must include a special character';
    if (password !== confirm) errs.confirm = 'Passwords do not match';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async () => {
    clearError();
    if (!validate()) return;
    setLoading(true);
    try {
      await register(name.trim(), email.trim().toLowerCase(), password);
    } catch (_) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps='handled'>
        <View style={styles.header}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Start using the app today</Text>
        </View>

        <View style={styles.card}>
          <ErrorBox message={error} />

          <Input label='Full Name' value={name} onChangeText={setName} placeholder='John Doe' error={fieldErrors.name} />
          <Input label='Email' value={email} onChangeText={setEmail} placeholder='you@example.com' keyboardType='email-address' autoCapitalize='none' error={fieldErrors.email} />
          <Input label='Password' value={password} onChangeText={setPassword} placeholder='Min 8 chars, 1 upper, 1 special' secureTextEntry error={fieldErrors.password} />
          <Input label='Confirm Password' value={confirm} onChangeText={setConfirm} placeholder='Repeat password' secureTextEntry error={fieldErrors.confirm} />

          <Button title='Create Account' onPress={handleRegister} loading={loading} />

          <TouchableOpacity style={styles.link} onPress={() => { clearError(); navigation.navigate('Login'); }}>
            <Text style={styles.linkText}>Already have an account? <Text style={styles.linkBold}>Sign In</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, backgroundColor: '#F3F4F6', justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 32 },
  title: { fontSize: 30, fontWeight: '800', color: '#1F2937' },
  subtitle: { fontSize: 15, color: '#6B7280', marginTop: 4 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 24, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 12, elevation: 3 },
  link: { marginTop: 20, alignItems: 'center' },
  linkText: { fontSize: 14, color: '#6B7280' },
  linkBold: { color: '#4F46E5', fontWeight: '700' },
});
