import React from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import { BusinessCard } from '../types';

interface CardFormData {
  contactName: string;
  company: string;
  jobTitle: string;
  email: string;
  phone: string;
  website: string;
  note: string;
  tags: string;
}

interface Props {
  formData: CardFormData;
  onChange: (field: keyof CardFormData, value: string) => void;
}

const CardForm: React.FC<Props> = ({ formData, onChange }) => {
  return (
    <ScrollView style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Contact Name"
        value={formData.contactName}
        onChangeText={(value) => onChange('contactName', value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Company"
        value={formData.company}
        onChangeText={(value) => onChange('company', value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Job Title"
        value={formData.jobTitle}
        onChangeText={(value) => onChange('jobTitle', value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={formData.email}
        onChangeText={(value) => onChange('email', value)}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={formData.phone}
        onChangeText={(value) => onChange('phone', value)}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Website"
        value={formData.website}
        onChangeText={(value) => onChange('website', value)}
        keyboardType="url"
        autoCapitalize="none"
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Tags (comma-separated)"
        value={formData.tags}
        onChangeText={(value) => onChange('tags', value)}
        autoCapitalize="none"
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Note (where you met, context, etc.)"
        value={formData.note}
        onChangeText={(value) => onChange('note', value)}
        multiline
        numberOfLines={4}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
});

export default CardForm;

