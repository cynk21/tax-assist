import React from 'react';
import { View, Text } from 'react-native';
import { Invoice } from '../types';

interface InvoiceCardProps {
  item: Invoice;
}

export const InvoiceCard = ({ item }: InvoiceCardProps) => (
  <View className="bg-white p-4 mb-2 rounded-xl shadow-sm border border-gray-100">
    <View className="flex-row justify-between items-center">
      <View>
        <Text className="text-lg font-bold text-gray-800">{item.vendor_name}</Text>
        <Text className="text-gray-500">{item.date} • SKR {item.skr_account}</Text>
      </View>
      <View className="items-end">
        <Text className="text-lg font-bold text-blue-600">
          {item.total_amount.toFixed(2)} {item.currency}
        </Text>
        <Text className="text-xs text-gray-400">{item.tax_rate}% USt.</Text>
      </View>
    </View>
  </View>
);
