import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Rồi bỗng bão tố</Text>
      <Text>Chợt mang em đi</Text>
      <Text>Còn đây</Text>
      <Text>Riêng mình anh tan nát tim đau</Text>
      <Text>Lòng vẫn nuối tiếc</Text>
      <Text>Đi tìm em nơi cuối trời</Text>
      <Text>Dù bão tố mưa giông vẫn không thể phai mờ</Text>
      <Text>Gọi em</Text>
      <Text>Bao ngày dù cho hình bóng đã xa</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
