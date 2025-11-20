import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useCards } from '../../hooks/useCards';
import CardItem from '../../components/CardItem';
import { BusinessCard } from '../../types';
import { StackScreenProps } from '@react-navigation/stack';

type CardsStackParamList = {
  CardsList: { folderId?: string } | undefined;
  CardDetail: { cardId: string };
};

type Props = StackScreenProps<CardsStackParamList, 'CardsList'>;

const CardsListScreen: React.FC<Props> = ({ navigation, route }) => {
  const folderId = route?.params?.folderId;
  const { cards, loading, error, refresh } = useCards({ folderId });

  const handleCardPress = useCallback(
    (card: BusinessCard) => {
      navigation.navigate('CardDetail', { cardId: card.id });
    },
    [navigation]
  );

  const renderCard = ({ item }: { item: BusinessCard }) => (
    <CardItem card={item} onPress={() => handleCardPress(item)} />
  );

  if (loading && cards.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No business cards yet</Text>
            <Text style={styles.emptySubtext}>Add your first card to get started</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 16,
    textAlign: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
});

export default CardsListScreen;

