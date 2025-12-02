import { SafeAreaView } from 'react-native';
import { QuranApp } from '../src/components/QuranApp';

export default function QuranScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <QuranApp />
    </SafeAreaView>
  );
}
