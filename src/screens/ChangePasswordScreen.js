import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import AuthService from '../services/auth.service';
import Input from '../components/Input';
import Button from '../components/Button';
import ErrorBox from '../components/ErrorBox';

export default function ChangePasswordScreen({ navigation }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!currentPassword) errs.currentPassword = 'Current password is required';
    if (!newPassword) errs.newPassword = 'New password is required';
    else if (newPassword.length < 8) errs.newPassword = 'At least 8 characters';
    else if (!/[A-Z]/.test(newPassword)) errs.newPassword = 'Must include an uppercase letter';
    else if (!/[0-9]/.test(newPassword)) errs.newPassword = 'Must include a number';
    else if (!/[@$!%*?&]/.test(newPassword)) errs.newPassword = 'Must include a special character';
    if (newPassword !== confirm) errs.confirm = 'Passwords do not match';
    if (currentPassword && newPassword && currentPassword === newPassword) errs.newPassword = 'New password must differ from current';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = async () => {
    setError(''); setSuccess('');
    if (!validate()) return;
    setLoading(true);
    try {
      await AuthService.changePassword(currentPassword, newPassword);
      setSuccess('Password changed successfully');
      setCurrentPassword(''); setNewPassword(''); setConfirm('');
      setTimeout(() => navigation.goBack(), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps='handled'>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Change your password</Text>
          <Text style={styles.hint}>Min 8 characters with uppercase, number, and special character.</Text>

          <ErrorBox message={error} />
          {success ? <View style={styles.successBox}><Text style={styles.successText}>{success}</Text></View> : null}

          <Input label='Current Password' value={currentPassword} onChangeText={setCurrentPassword} placeholder='Enter current password' secureTextEntry error={fieldErrors.currentPassword} />
          <Input label='New Password' value={newPassword} onChangeText={setNewPassword} placeholder='Enter new password' secureTextEntry error={fieldErrors.newPassword} />
          <Input label='Confirm New Password' value={confirm} onChangeText={setConfirm} placeholder='Repeat new password' secureTextEntry error={fieldErrors.confirm} />

          <Button title='Update Password' onPress={handleChange} loading={loading} />
          <Button title='Cancel' onPress={() => navigation.goBack()} variant='outline' />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 24, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#1F2937', marginBottom: 6 },
  hint: { fontSize: 13, color: '#9CA3AF', marginBottom: 20 },
  successBox: { backgroundColor: '#D1FAE5', borderRadius: 8, padding: 12, marginBottom: 16 },
  successText: { color: '#065F46', fontSize: 13, textAlign: 'center' },
});
