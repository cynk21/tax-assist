import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Save, X } from 'lucide-react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { supabase, uploadReceiptImage } from '../lib/supabase';

export default function Verify() {
  const params = useLocalSearchParams();
  
  const [vendor, setVendor] = useState(params.vendor_name as string || '');
  const [date, setDate] = useState(params.date as string || '');
  const [amount, setAmount] = useState(params.total_amount as string || '');
  const [taxRate, setTaxRate] = useState(params.tax_rate as string || '19');
  const [skr, setSkr] = useState(params.skr_account as string || '4900');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!vendor || !date || !amount) {
      Alert.alert('Fehler', 'Bitte alle Felder ausfüllen.');
      return;
    }

    setIsSaving(true);
    try {
      let publicUrl = params.image_url as string;
      
      // Upload image to Supabase Storage if it's a local uri
      if (publicUrl && !publicUrl.startsWith('http')) {
        const fileName = `${Date.now()}_${vendor.replace(/\s/g, '_')}.jpg`;
        const uploadedUrl = await uploadReceiptImage(publicUrl, fileName);
        if (uploadedUrl) {
          publicUrl = uploadedUrl;
        }
      }

      const { error } = await supabase.from('invoices').insert([
        {
          vendor_name: vendor,
          date: date,
          total_amount: parseFloat(amount.toString().replace(',', '.')),
          tax_rate: parseInt(taxRate),
          currency: 'EUR',
          skr_account: skr,
          status: 'verified',
          image_url: publicUrl,
        },
      ]);

      if (error) throw error;
      router.dismissAll();
      router.replace('/dashboard');
    } catch (error: any) {
      Alert.alert('Fehler', error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50 p-6">
      <View className="space-y-4">
        <View>
          <Text className="text-sm font-semibold text-gray-500 mb-1 ml-1">Händler</Text>
          <TextInput className="bg-white p-4 rounded-xl border border-gray-200 text-lg" value={vendor} onChangeText={setVendor} />
        </View>
        <View className="flex-row space-x-4">
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-500 mb-1 ml-1">Datum</Text>
            <TextInput className="bg-white p-4 rounded-xl border border-gray-200 text-lg" value={date} onChangeText={setDate} />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-500 mb-1 ml-1">Betrag (€)</Text>
            <TextInput className="bg-white p-4 rounded-xl border border-gray-200 text-lg" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
          </View>
        </View>
        <View>
          <Text className="text-sm font-semibold text-gray-500 mb-1 ml-1">Steuersatz (%)</Text>
          <View className="flex-row bg-white rounded-xl border border-gray-200">
            <TouchableOpacity onPress={() => setTaxRate('19')} className={`flex-1 p-4 items-center rounded-l-xl ${taxRate === '19' ? 'bg-blue-600' : ''}`}>
              <Text className={`font-bold ${taxRate === '19' ? 'text-white' : 'text-gray-600'}`}>19%</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setTaxRate('7')} className={`flex-1 p-4 items-center rounded-r-xl ${taxRate === '7' ? 'bg-blue-600' : ''}`}>
              <Text className={`font-bold ${taxRate === '7' ? 'text-white' : 'text-gray-600'}`}>7%</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View>
          <Text className="text-sm font-semibold text-gray-500 mb-1 ml-1">SKR 03 Konto</Text>
          <TextInput className="bg-white p-4 rounded-xl border border-gray-200 text-lg" value={skr} onChangeText={setSkr} keyboardType="numeric" />
        </View>
      </View>
      <TouchableOpacity onPress={handleSave} disabled={isSaving} className="bg-blue-600 mt-10 p-5 rounded-2xl flex-row justify-center items-center shadow-md">
        {isSaving ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-xl">Speichern</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}
