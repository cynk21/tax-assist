import * as MailComposer from 'expo-mail-composer';
import * as FileSystem from 'expo-file-system';

export async function shareDatevCsv(csvContent: string, email: string) {
  const fileUri = `${FileSystem.cacheDirectory}datev_export.csv`;
  
  await FileSystem.writeAsStringAsync(fileUri, csvContent, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  const isAvailable = await MailComposer.isAvailableAsync();
  if (isAvailable) {
    await MailComposer.composeAsync({
      recipients: [email],
      subject: 'DATEV Buchungsstapel Export',
      body: 'Anbei der DATEV Buchungsstapel.',
      attachments: [fileUri],
    });
  } else {
    throw new Error('E-Mail-Dienst ist nicht verfügbar.');
  }
}
