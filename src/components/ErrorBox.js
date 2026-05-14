import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ErrorBox({ message }) {
  if (!message) return null;
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: '#FEE2E2', borderRadius: 8, padding: 12, marginBottom: 16 },
  text: { color: '#B91C1C', fontSize: 13, textAlign: 'center' },
});
