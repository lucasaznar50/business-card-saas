import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import client from '../../api/client';
import { BusinessCard } from '../../types';
import { useCards } from '../../hooks/useCards';

type CardsStackParamList = {
  CardsList: undefined;
  CardDetail: { cardId: string };
};

type CardDetailScreenRouteProp = RouteProp<CardsStackParamList, 'CardDetail'>;
type CardDetailScreenNavigationProp = StackNavigationProp<CardsStackParamList, 'CardDetail'>;

interface Props {
  route: CardDetailScreenRouteProp;
  navigation: CardDetailScreenNavigationProp;
}

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';

const CardDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { cardId } = route.params;
  const [card, setCard] = useState<BusinessCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    contactName: '',
    company: '',
    jobTitle: '',
    email: '',
    phone: '',
    website: '',
    note: '',
    tags: '',
  });
  const [saving, setSaving] = useState(false);
  const { refresh } = useCards({ autoFetch: false });

  useEffect(() => {
    fetchCard();
  }, [cardId]);

  const fetchCard = async () => {
    try {
      setLoading(true);
      const response = await client.get(`/cards/${cardId}`);
      const cardData = response.data.data;
      setCard(cardData);
      setFormData({
        contactName: cardData.contactName || '',
        company: cardData.company || '',
        jobTitle: cardData.jobTitle || '',
        email: cardData.email || '',
        phone: cardData.phone || '',
        website: cardData.website || '',
        note: cardData.note || '',
        tags: cardData.tags?.join(', ') || '',
      });
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.error || 'Failed to load card');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const updateData: any = { ...formData };
      if (updateData.tags) {
        updateData.tags = updateData.tags.split(',').map((t: string) => t.trim()).filter((t: string) => t);
      }
      
      const response = await client.put(`/cards/${cardId}`, updateData);
      setCard(response.data.data);
      setEditing(false);
      refresh();
      Alert.alert('Success', 'Card updated successfully');
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.error || 'Failed to update card');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Card',
      'Are you sure you want to delete this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await client.delete(`/cards/${cardId}`);
              refresh();
              navigation.goBack();
            } catch (error: any) {
              Alert.alert('Error', error.response?.data?.error || 'Failed to delete card');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!card) {
    return (
      <View style={styles.centerContainer}>
        <Text>Card not found</Text>
      </View>
    );
  }

  const imageUri = card.imageUrl.startsWith('http')
    ? card.imageUrl
    : `${API_URL}${card.imageUrl}`;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: imageUri }} style={styles.image} />

      <View style={styles.content}>
        {editing ? (
          <>
            <TextInput
              style={styles.input}
              placeholder="Contact Name"
              value={formData.contactName}
              onChangeText={(value) => setFormData({ ...formData, contactName: value })}
            />
            <TextInput
              style={styles.input}
              placeholder="Company"
              value={formData.company}
              onChangeText={(value) => setFormData({ ...formData, company: value })}
            />
            <TextInput
              style={styles.input}
              placeholder="Job Title"
              value={formData.jobTitle}
              onChangeText={(value) => setFormData({ ...formData, jobTitle: value })}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={formData.email}
              onChangeText={(value) => setFormData({ ...formData, email: value })}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Phone"
              value={formData.phone}
              onChangeText={(value) => setFormData({ ...formData, phone: value })}
              keyboardType="phone-pad"
            />
            <TextInput
              style={styles.input}
              placeholder="Website"
              value={formData.website}
              onChangeText={(value) => setFormData({ ...formData, website: value })}
              keyboardType="url"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Tags (comma-separated)"
              value={formData.tags}
              onChangeText={(value) => setFormData({ ...formData, tags: value })}
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Note"
              value={formData.note}
              onChangeText={(value) => setFormData({ ...formData, note: value })}
              multiline
              numberOfLines={4}
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  setEditing(false);
                  fetchCard();
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.saveButtonText}>Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.name}>{card.contactName || 'Unnamed Contact'}</Text>
            {card.company && <Text style={styles.company}>{card.company}</Text>}
            {card.jobTitle && <Text style={styles.jobTitle}>{card.jobTitle}</Text>}
            {card.email && <Text style={styles.field}>📧 {card.email}</Text>}
            {card.phone && <Text style={styles.field}>📞 {card.phone}</Text>}
            {card.website && <Text style={styles.field}>🌐 {card.website}</Text>}
            {card.tags && card.tags.length > 0 && (
              <View style={styles.tagsContainer}>
                {card.tags.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            )}
            {card.note && (
              <View style={styles.noteContainer}>
                <Text style={styles.noteLabel}>Note:</Text>
                <Text style={styles.note}>{card.note}</Text>
              </View>
            )}
            {card.latitude && card.longitude && (
              <Text style={styles.field}>
                📍 Location: {card.latitude.toFixed(4)}, {card.longitude.toFixed(4)}
              </Text>
            )}
            <Text style={styles.date}>
              Added: {new Date(card.createdAt).toLocaleDateString()}
            </Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.editButton]}
                onPress={() => setEditing(true)}
              >
                <Text style={styles.editButtonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.deleteButton]}
                onPress={handleDelete}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  company: {
    fontSize: 18,
    color: '#666',
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 16,
    color: '#999',
    marginBottom: 16,
  },
  field: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  tag: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 14,
    color: '#333',
  },
  noteContainer: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  noteLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  note: {
    fontSize: 16,
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    flex: 0.45,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#007AFF',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#ff3b30',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#34C759',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#999',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CardDetailScreen;

