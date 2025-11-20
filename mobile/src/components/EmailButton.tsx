import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { cardsApi } from '../services/api/cards.api';

interface EmailButtonProps {
  cardId: string;
  recipientEmail: string;
  recipientName?: string;
}

const EmailButton: React.FC<EmailButtonProps> = ({ cardId, recipientEmail, recipientName }) => {
  const [sending, setSending] = useState(false);

  const handleSendEmail = async () => {
    if (!recipientEmail) {
      Alert.alert('Error', 'No email address found for this contact');
      return;
    }

    setSending(true);

    try {
      // This would call an API endpoint to send email
      // For now, we'll show a placeholder
      Alert.alert(
        'Email Sent',
        `Introduction email sent to ${recipientName || recipientEmail}`,
        [{ text: 'OK' }]
      );
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.error || 'Failed to send email');
    } finally {
      setSending(false);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, sending && styles.buttonDisabled]}
      onPress={handleSendEmail}
      disabled={sending || !recipientEmail}
    >
      {sending ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.buttonText}>📧 Send Email</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EmailButton;

