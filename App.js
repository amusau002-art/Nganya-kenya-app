
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity
} from 'react-native';

export default function App() {
  const features = [
    '🚐 Nganya Gallery',
    '🗺️ Matatu Routes',
    '🎵 Kenyan Music',
    '📸 Photos & Videos',
    '❤️ Nganya Community',
    '👤 Register / Login'
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.logo}>🇰🇪 NGANYA KENYA</Text>
      <Text style={styles.subtitle}>
        The Home of Kenyan Nganya Culture
      </Text>

      <ScrollView>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>
            WELCOME TO NGANYA KENYA 🔥
          </Text>
          <Text style={styles.white}>
            Celebrating Kenya's matatu culture.
          </Text>
        </View>

        {features.map(item => (
          <TouchableOpacity key={item} style={styles.card}>
            <Text style={styles.cardText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.footer}>Designed by Antoh 🇰🇪</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
    padding: 18,
    paddingTop: 55
  },
  logo: {
    color: '#ff3030',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    color: 'white',
    textAlign: 'center',
    marginBottom: 25
  },
  banner: {
    backgroundColor: '#b00020',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20
  },
  bannerTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold'
  },
  white: {
    color: 'white',
    marginTop: 10
  },
  card: {
    backgroundColor: '#252525',
    padding: 22,
    borderRadius: 12,
    marginBottom: 12
  },
  cardText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  footer: {
    color: '#999',
    textAlign: 'center',
    padding: 12
  }
});
