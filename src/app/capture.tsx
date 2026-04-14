import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { X, Image as ImageIcon } from 'lucide-react-native';
import { router } from 'expo-router';
import { processReceipt } from '../lib/gemini';
import { LoadingOverlay } from '../components/LoadingOverlay';

export default function Capture() {
  const [permission, requestPermission] = useCameraPermissions();
  const [isProcessing, setIsProcessing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View className="flex-1 justify-center items-center p-6 bg-white">
        <Text className="text-center text-lg mb-4 text-gray-700">Kamera-Zugriff erforderlich.</Text>
        <TouchableOpacity 
          onPress={requestPermission}
          className="bg-blue-600 px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-bold">Zugriff erlauben</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCapture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
        if (photo?.uri) processImage(photo.uri);
      } catch (error) {
        Alert.alert("Fehler", "Foto fehlgeschlagen.");
      }
    }
  };

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!result.canceled && result.assets[0].uri) processImage(result.assets[0].uri);
  };

  const processImage = async (uri: string) => {
    setIsProcessing(true);
    try {
      const data = await processReceipt(uri);
      router.push({
        pathname: '/verify',
        params: { ...data, image_url: uri }
      });
    } catch (error: any) {
      Alert.alert("Fehler", error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View className="flex-1 bg-black">
      {isProcessing && <LoadingOverlay message="KI analysiert Beleg..." />}
      <CameraView ref={cameraRef} className="flex-1" facing="back">
        <View className="flex-1 justify-between p-6">
          <TouchableOpacity onPress={() => router.back()} className="bg-black/40 w-10 h-10 rounded-full items-center justify-center">
            <X color="white" size={24} />
          </TouchableOpacity>
          <View className="flex-row justify-around items-center mb-10">
            <TouchableOpacity onPress={handlePickImage} className="bg-white/20 p-4 rounded-full">
              <ImageIcon color="white" size={28} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleCapture} className="bg-white w-20 h-20 rounded-full items-center justify-center border-4 border-gray-300">
              <View className="w-16 h-16 rounded-full bg-white" />
            </TouchableOpacity>
            <View className="w-14" />
          </View>
        </View>
      </CameraView>
    </View>
  );
}
