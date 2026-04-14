import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Filter } from 'lucide-react-native';

interface FilterBarProps {
  label: string;
}

export const FilterBar = ({ label }: FilterBarProps) => (
  <View className="flex-row space-x-2 mb-4">
    <TouchableOpacity className="bg-white px-4 py-2 rounded-full border border-gray-200 flex-row items-center">
      <Filter size={16} color="#6b7280" />
      <Text className="ml-2 text-gray-600">{label}</Text>
    </TouchableOpacity>
  </View>
);
