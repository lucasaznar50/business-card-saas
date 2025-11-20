import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { BusinessCard } from '../types';

interface Props {
  card: BusinessCard;
  onPress: () => void;
}

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';

const CardItem: React.FC<Props> = ({ card, onPress }) => {
  const imageUri = card.imageUrl.startsWith('http')
    ? card.imageUrl
    : `${API_URL}${card.imageUrl}`;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {card.contactName || 'Unnamed Contact'}
        </Text>
        {card.company && (
          <Text style={styles.company} numberOfLines={1}>
            {card.company}
          </Text>
        )}
        {card.jobTitle && (
          <Text style={styles.jobTitle} numberOfLines={1}>
            {card.jobTitle}
          </Text>
        )}
        {card.note && (
          <Text style={styles.note} numberOfLines={2}>
            {card.note}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  jobTitle: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  note: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default CardItem;

