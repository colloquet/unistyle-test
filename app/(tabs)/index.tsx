import { Button } from 'react-native';

import MyIcon from '@/components/my-icon';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UnistylesRuntime, useUnistyles } from 'react-native-unistyles';

export default function HomeScreen() {
  const { rt } = useUnistyles();
  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <MyIcon name="home" size={24} uniProps={(theme) => ({ color: theme.colors.typography })} />
      <Button
        title="Change Theme"
        onPress={() => UnistylesRuntime.setTheme(rt.themeName === 'light' ? 'dark' : 'light')}
      />
    </SafeAreaView>
  );
}
