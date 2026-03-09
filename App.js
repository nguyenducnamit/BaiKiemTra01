import React from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, Image, 
  SafeAreaView, Platform, ImageBackground 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// --- 1. MÀN HÌNH TRANG CHỦ (HOME SCREEN) ---
function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.homeContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello 👋</Text>
          <Text style={styles.username}>Christie Doe</Text>
        </View>
        <Image 
          source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }} 
          style={styles.avatar} 
        />
      </View>

      <Text style={styles.sectionTitle}>Your Insights</Text>

      {/* Lưới 4 nút chức năng (Sử dụng Emoji thay cho Icon để tránh lỗi) */}
      <View style={styles.grid}>
        {/* Nút 1: Scan New -> Chuyển sang màn hình Scan */}
        <TouchableOpacity 
          style={styles.card} 
          onPress={() => navigation.navigate('Scan')}
        >
          <View style={[styles.iconBg, { backgroundColor: '#F0EFFF' }]}>
            <Text style={styles.emoji}>📷</Text>
          </View>
          <Text style={styles.cardTitle}>Scan new</Text>
          <Text style={styles.cardSub}>Scanned 483</Text>
        </TouchableOpacity>

        {/* Nút 2: Counterfeits */}
        <TouchableOpacity style={styles.card}>
          <View style={[styles.iconBg, { backgroundColor: '#FFF0F0' }]}>
            <Text style={styles.emoji}>⚠️</Text>
          </View>
          <Text style={styles.cardTitle}>Counterfeits</Text>
          <Text style={styles.cardSub}>Counterfeited 32</Text>
        </TouchableOpacity>

        {/* Nút 3: Success */}
        <TouchableOpacity style={styles.card}>
          <View style={[styles.iconBg, { backgroundColor: '#EFFFF4' }]}>
            <Text style={styles.emoji}>✅</Text>
          </View>
          <Text style={styles.cardTitle}>Success</Text>
          <Text style={styles.cardSub}>Checkouts 8</Text>
        </TouchableOpacity>

        {/* Nút 4: Directory */}
        <TouchableOpacity style={styles.card}>
          <View style={[styles.iconBg, { backgroundColor: '#F0F8FF' }]}>
            <Text style={styles.emoji}>📅</Text>
          </View>
          <Text style={styles.cardTitle}>Directory</Text>
          <Text style={styles.cardSub}>History 26</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- 2. MÀN HÌNH QUÉT MÃ (SCAN SCREEN) ---
function ScanScreen({ navigation }) {
  const juiceImage = 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=800&auto=format&fit=crop';

  return (
    <View style={styles.scanContainer}>
      <ImageBackground source={{ uri: juiceImage }} style={styles.bgImage}>
        <View style={styles.overlay}>
          <SafeAreaView style={styles.scanSafeArea}>
            
            {/* Nút Back quay lại */}
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => navigation.goBack()}
            >
              <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{"<"}</Text>
            </TouchableOpacity>

            {/* Khung viền ngắm quét mã */}
            <View style={styles.focusFrame}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              <View style={styles.glassOverlay} />
            </View>

            {/* Thẻ thông tin sản phẩm */}
            <View style={styles.bottomCard}>
              <Image source={{ uri: juiceImage }} style={styles.thumbImage} />
              <View style={styles.productInfo}>
                <Text style={styles.brandName}>Lauren's</Text>
                <Text style={styles.productName}>Orange Juice</Text>
              </View>
              <TouchableOpacity style={styles.addButton}>
                <Text style={{ color: '#FFF', fontSize: 24, fontWeight: 'bold' }}>+</Text>
              </TouchableOpacity>
            </View>

          </SafeAreaView>
        </View>
      </ImageBackground>
    </View>
  );
}

// --- 3. CẤU HÌNH NAVIGATION CHÍNH ---
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Scan" 
          component={ScanScreen} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- 4. TRANG TRÍ (STYLES) ---
const styles = StyleSheet.create({
  homeContainer: { flex: 1, backgroundColor: '#FAFAFA', paddingTop: Platform.OS === 'android' ? 40 : 0 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginTop: 20, marginBottom: 30 },
  greeting: { fontSize: 26, fontWeight: 'bold', color: '#333' },
  username: { fontSize: 14, color: '#888', marginTop: 4 },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#333', paddingHorizontal: 24, marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, justifyContent: 'space-between' },
  card: { backgroundColor: '#FFF', width: '45%', padding: 20, borderRadius: 20, marginBottom: 20, marginHorizontal: '2.5%', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  iconBg: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  emoji: { fontSize: 24 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: '#333', marginBottom: 5 },
  cardSub: { fontSize: 12, color: '#A0A0A0' },

  scanContainer: { flex: 1 },
  bgImage: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(230, 220, 210, 0.4)' },
  scanSafeArea: { flex: 1, paddingTop: Platform.OS === 'android' ? 40 : 0 },
  backButton: { width: 44, height: 44, backgroundColor: '#FFF', borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginLeft: 20, marginTop: 10 },
  focusFrame: { width: 280, height: 280, alignSelf: 'center', marginTop: 80, position: 'relative' },
  glassOverlay: { flex: 1, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, margin: 5 },
  corner: { position: 'absolute', width: 40, height: 40, borderColor: '#FFF' },
  topLeft: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 20 },
  topRight: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 20 },
  bottomLeft: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 20 },
  bottomRight: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 20 },
  
  bottomCard: { position: 'absolute', bottom: 50, alignSelf: 'center', width: '85%', backgroundColor: '#FFF', borderRadius: 20, flexDirection: 'row', alignItems: 'center', padding: 15 },
  thumbImage: { width: 40, height: 50, borderRadius: 8, marginRight: 15 },
  productInfo: { flex: 1 },
  brandName: { fontSize: 12, color: '#888' },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  addButton: { width: 40, height: 40, backgroundColor: '#6B4EFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center' }
});