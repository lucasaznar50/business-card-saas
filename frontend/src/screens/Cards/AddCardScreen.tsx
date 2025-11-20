import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import client from '../../api/client';
import CardForm from '../../components/CardForm';
import FolderPicker from '../../components/FolderPicker';
import { useCards } from '../../hooks/useCards';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';

const AddCardScreen: React.FC = () => {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{ sent: boolean; error?: string } | null>(null);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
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
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const { refresh } = useCards({ autoFetch: false });

  const pickImage = async (useCamera: boolean) => {
    try {
      let result;
      if (useCamera) {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Camera permission is required');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      } else {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Photo library permission is required');
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Location permission is required');
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
      Alert.alert('Success', 'Location captured');
    } catch (error) {
      Alert.alert('Error', 'Failed to get location');
    }
  };

  const handleSubmit = async () => {
    if (!imageUri) {
      Alert.alert('Error', 'Please select an image');
      return;
    }

    try {
      setUploading(true);

      const formDataToSend = new FormData();
      
      // Add image
      const filename = imageUri.split('/').pop() || 'image.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';
      
      formDataToSend.append('image', {
        uri: imageUri,
        name: filename,
        type,
      } as any);

      // Add form fields
      if (formData.contactName) formDataToSend.append('contactName', formData.contactName);
      if (formData.company) formDataToSend.append('company', formData.company);
      if (formData.jobTitle) formDataToSend.append('jobTitle', formData.jobTitle);
      if (formData.email) formDataToSend.append('email', formData.email);
      if (formData.phone) formDataToSend.append('phone', formData.phone);
      if (formData.website) formDataToSend.append('website', formData.website);
      if (formData.note) formDataToSend.append('note', formData.note);
      if (formData.tags) {
        const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);
        formDataToSend.append('tags', JSON.stringify(tagsArray));
      }
      if (location) {
        formDataToSend.append('latitude', location.latitude.toString());
        formDataToSend.append('longitude', location.longitude.toString());
      }
      if (selectedFolderId) {
        formDataToSend.append('folderId', selectedFolderId);
      } else {
        formDataToSend.append('folderId', '');
      }

      setSendingEmail(true);
      setEmailStatus(null);
      
      const response = await client.post('/cards', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSendingEmail(false);
      
      // Check email status
      if (response.data.emailStatus) {
        setEmailStatus(response.data.emailStatus);
      }

      const successMessage = response.data.emailStatus?.sent
        ? 'Card added successfully! Introduction email sent.'
        : response.data.emailStatus?.error && formData.email
        ? `Card added successfully! Email not sent: ${response.data.emailStatus.error}`
        : 'Card added successfully!';

      Alert.alert('Success', successMessage, [
        {
          text: 'OK',
          onPress: () => {
            // Reset form
            setImageUri(null);
            setFormData({
              contactName: '',
              company: '',
              jobTitle: '',
              email: '',
              phone: '',
              website: '',
              note: '',
              tags: '',
            });
            setLocation(null);
            setEmailStatus(null);
            setSelectedFolderId(null);
            refresh();
          },
        },
      ]);
    } catch (error: any) {
      setSendingEmail(false);
      Alert.alert('Error', error.response?.data?.error || 'Failed to add card');
    } finally {
      setUploading(false);
      setSendingEmail(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageSection}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>No image selected</Text>
          </View>
        )}
        <View style={styles.imageButtons}>
          <TouchableOpacity
            style={styles.imageButton}
            onPress={() => pickImage(true)}
          >
            <Text style={styles.imageButtonText}>📷 Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.imageButton}
            onPress={() => pickImage(false)}
          >
            <Text style={styles.imageButtonText}>🖼️ Gallery</Text>
          </TouchableOpacity>
        </View>
      </View>

      <CardForm
        formData={formData}
        onChange={(field, value) => setFormData({ ...formData, [field]: value })}
      />

      <TouchableOpacity
        style={styles.locationButton}
        onPress={getCurrentLocation}
      >
        <Text style={styles.locationButtonText}>
          {location ? '📍 Location Captured' : '📍 Get Current Location'}
        </Text>
      </TouchableOpacity>

      {(uploading || sendingEmail) && (
        <View style={styles.statusContainer}>
          {uploading && (
            <Text style={styles.statusText}>
              📤 Uploading card...
            </Text>
          )}
          {sendingEmail && (
            <Text style={styles.statusText}>
              📧 Sending introduction email...
            </Text>
          )}
        </View>
      )}

      {emailStatus && !uploading && !sendingEmail && (
        <View style={styles.statusContainer}>
          {emailStatus.sent ? (
            <Text style={styles.successText}>
              ✅ Email sent successfully!
            </Text>
          ) : (
            <Text style={styles.errorText}>
              ⚠️ Email not sent: {emailStatus.error || 'Unknown error'}
            </Text>
          )}
        </View>
      )}

      <TouchableOpacity
        style={[styles.submitButton, (uploading || sendingEmail) && styles.submitButtonDisabled]}
        onPress={handleSubmit}
        disabled={uploading || sendingEmail}
      >
        {(uploading || sendingEmail) ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitButtonText}>Save Card</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  imageSection: {
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  placeholderText: {
    color: '#999',
    fontSize: 16,
  },
  imageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  imageButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    flex: 0.45,
    alignItems: 'center',
  },
  imageButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  locationButton: {
    backgroundColor: '#34C759',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  locationButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  statusContainer: {
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  statusText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  successText: {
    fontSize: 14,
    color: '#34C759',
    textAlign: 'center',
    fontWeight: '600',
  },
  errorText: {
    fontSize: 14,
    color: '#FF3B30',
    textAlign: 'center',
  },
});

export default AddCardScreen;

