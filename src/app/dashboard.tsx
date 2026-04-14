import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, SafeAreaView, ScrollView } from 'react-native';
import { Plus, Download } from 'lucide-react-native';
import { router } from 'expo-router';
import { supabase } from '../lib/supabase';
import { Invoice } from '../types';
import { generateDatevCsv } from '../lib/datev';
import { shareDatevCsv } from '../lib/mail';
import { InvoiceCard } from '../components/InvoiceCard';

export default function Dashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM

  useEffect(() => {
    fetchInvoices();
  }, [selectedMonth]);

  async function fetchInvoices() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('invoices')
        .select('*')
        .gte('date', `${selectedMonth}-01`)
        .lte('date', `${selectedMonth}-31`)
        .order('date', { ascending: false });

      if (error) throw error;
      setInvoices(data || []);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleExport = async () => {
    if (invoices.length === 0) {
      Alert.alert('Hinweis', `Keine Rechnungen für ${selectedMonth} gefunden.`);
      return;
    }
    
    try {
      const csv = generateDatevCsv(invoices);
      await shareDatevCsv(csv, 'buchhaltung@beispiel.de');
    } catch (error: any) {
      Alert.alert('Export Fehler', error.message);
    }
  };

  const months = Array.from({ length: 12 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    return d.toISOString().slice(0, 7);
  });

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 p-4">
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-3xl font-extrabold text-gray-900">TaxAssist AI</Text>
          <TouchableOpacity 
            onPress={handleExport}
            className="bg-blue-100 p-2 rounded-full"
          >
            <Download size={24} color="#2563eb" />
          </TouchableOpacity>
        </View>

        <View className="mb-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row space-x-2">
              {months.map(m => (
                <TouchableOpacity 
                  key={m}
                  onPress={() => setSelectedMonth(m)}
                  className={`px-4 py-2 rounded-full border ${selectedMonth === m ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-200'}`}
                >
                  <Text className={selectedMonth === m ? 'text-white font-bold' : 'text-gray-600'}>{m}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {loading ? (
          <Text className="text-center mt-10 text-gray-500">Lade Belege...</Text>
        ) : (
          <FlatList
            data={invoices}
            keyExtractor={(item) => item.id || Math.random().toString()}
            renderItem={({ item }) => <InvoiceCard item={item} />}
            ListEmptyComponent={
              <View className="mt-20 items-center">
                <Text className="text-gray-400 italic">Keine Belege für diesen Zeitraum.</Text>
              </View>
            }
            showsVerticalScrollIndicator={false}
          />
        )}

        <TouchableOpacity 
          onPress={() => router.push('/capture')}
          className="absolute bottom-8 right-8 bg-blue-600 w-16 h-16 rounded-full items-center justify-center shadow-lg"
        >
          <Plus size={32} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
