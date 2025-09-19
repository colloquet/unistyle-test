import MyIcon from '@/components/my-icon';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabTwoScreen() {
  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <MyIcon name="home" size={24} uniProps={(theme) => ({ color: theme.colors.typography })} />
    </SafeAreaView>
  );
}
