import { Button } from 'react-native';

import MyIcon from '@/components/my-icon';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UnistylesRuntime, useUnistyles } from 'react-native-unistyles';

export default function HomeScreen() {
  const { rt } = useUnistyles();
  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((color) => (
        <MyIcon
          key={color}
          name="home"
          size={24}
          uniProps={(theme) => ({ color: theme.colors[`gray${color}` as keyof typeof theme.colors] })}
        />
      ))}
      <Button
        title="Change Theme"
        onPress={() => UnistylesRuntime.setTheme(rt.themeName === 'light' ? 'dark' : 'light')}
      />
    </SafeAreaView>
  );
}
