import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  TextInput,
} from 'react-native';
import { useFolders } from '../hooks/useFolders';
import { Folder } from '../types';

interface FolderPickerProps {
  selectedFolderId?: string | null;
  onSelect: (folderId: string | null) => void;
  showUnorganized?: boolean;
}

const FolderPicker: React.FC<FolderPickerProps> = ({
  selectedFolderId,
  onSelect,
  showUnorganized = true,
}) => {
  const { folders, loading } = useFolders();
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelect = (folderId: string | null) => {
    onSelect(folderId);
    setModalVisible(false);
  };

  const selectedFolder = folders.find(f => f.id === selectedFolderId);

  return (
    <>
      <TouchableOpacity
        style={styles.pickerButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.pickerButtonText}>
          {selectedFolder ? `📁 ${selectedFolder.name}` : '📁 Select Folder'}
        </Text>
        <Text style={styles.chevron}>›</Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Folder</Text>

            {showUnorganized && (
              <TouchableOpacity
                style={[
                  styles.folderOption,
                  selectedFolderId === null && styles.folderOptionSelected,
                ]}
                onPress={() => handleSelect(null)}
              >
                <Text style={styles.folderOptionText}>📂 Unorganized</Text>
                {selectedFolderId === null && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
            )}

            <FlatList
              data={folders}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.folderOption,
                    selectedFolderId === item.id && styles.folderOptionSelected,
                  ]}
                  onPress={() => handleSelect(item.id)}
                >
                  <View style={styles.folderOptionLeft}>
                    <View
                      style={[
                        styles.colorDot,
                        { backgroundColor: item.color || '#007AFF' },
                      ]}
                    />
                    <Text style={styles.folderOptionText}>{item.name}</Text>
                  </View>
                  {selectedFolderId === item.id && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  pickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  pickerButtonText: {
    fontSize: 16,
    color: '#333',
  },
  chevron: {
    fontSize: 20,
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  folderOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f5f5f5',
  },
  folderOptionSelected: {
    backgroundColor: '#e3f2fd',
  },
  folderOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  folderOptionText: {
    fontSize: 16,
    color: '#333',
  },
  checkmark: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  cancelButton: {
    marginTop: 20,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
  },
});

export default FolderPicker;

