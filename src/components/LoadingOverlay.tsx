import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

interface LoadingOverlayProps {
  message: string;
}

export const LoadingOverlay = ({ message }: LoadingOverlayProps) => (
  <View className="flex-1 justify-center items-center bg-gray-900/50 absolute inset-0 z-50">
    <View className="bg-white p-6 rounded-2xl items-center shadow-xl">
      <ActivityIndicator size="large" color="#3b82f6" />
      <Text className="text-gray-900 mt-4 font-bold text-lg">{message}</Text>
    </View>
  </View>
);
