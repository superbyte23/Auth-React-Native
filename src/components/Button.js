import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function Button({ title, onPress, loading = false, variant = 'primary', disabled = false }) {
  const isOutline = variant === 'outline';
  return (
    <TouchableOpacity
      style={[styles.btn, isOutline ? styles.outline : styles.primary, (disabled || loading) && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
    >
      {loading
        ? <ActivityIndicator color={isOutline ? '#4F46E5' : '#fff'} />
        : <Text style={[styles.text, isOutline && styles.outlineText]}>{title}</Text>
      }
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  primary: { backgroundColor: '#4F46E5' },
  outline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: '#4F46E5' },
  disabled: { opacity: 0.6 },
  text: { color: '#fff', fontSize: 16, fontWeight: '700' },
  outlineText: { color: '#4F46E5' },
});
