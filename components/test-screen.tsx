import MyIcon from '@/components/my-icon';
import { Button, ScrollView, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { UnistylesRuntime, useUnistyles } from 'react-native-unistyles';

export default function TestScreen() {
  const { rt } = useUnistyles();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1 }}>
        <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', width: '100%' }}>
          {[...Array(1000)].map((_, index) => (
            <MyIcon
              key={index}
              name="home"
              size={24}
              index={index}
              uniProps={(theme) => {
                return { color: theme.colors.gray900 };
              }}
            />
          ))}
        </View>
      </ScrollView>
      <Button
        title="Change Theme"
        onPress={() => UnistylesRuntime.setTheme(rt.themeName === 'light' ? 'dark' : 'light')}
      />
    </SafeAreaView>
  );
}
