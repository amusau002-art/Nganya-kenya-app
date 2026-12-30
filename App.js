
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  StatusBar, TouchableOpacity, Alert
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('Home');

  const features = [
    { name: 'Nganya Gallery', icon: '🚐', color: '#b00020' },
    { name: 'Matatu Routes', icon: '🗺️', color: '#087f3e' },
    { name: 'Kenyan Music', icon: '🎵', color: '#b00020' },
    { name: 'Photos & Videos', icon: '📸', color: '#087f3e' },
    { name: 'Nganya Community', icon: '❤️', color: '#b00020' },
    { name: 'Register / Login', icon: '👤', color: '#087f3e' }
  ];

  const descriptions = {
    'Nganya Gallery': 'Discover decorated matatus, artwork and interior designs.',
    'Matatu Routes': 'Explore Kenyan matatu routes and destinations.',
    'Kenyan Music': 'Discover music and entertainment from Kenya.',
    'Photos & Videos': 'Explore photos and videos from Nganya culture.',
    'Nganya Community': 'Connect with fellow matatu culture lovers.',
    'Register / Login': 'Your Nganya Kenya account starts here.'
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#101010" />

      <View style={styles.header}>
        <Text style={styles.logo}>🇰🇪 NGANYA KENYA</Text>
        <Text style={styles.subtitle}>
          THE HOME OF KENYAN NGANYA CULTURE
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {screen === 'Home' ? (
          <>
            <View style={styles.banner}>
              <Text style={styles.bannerTitle}>
                WELCOME TO NGANYA KENYA 🔥
              </Text>
              <Text style={styles.white}>
                Celebrating Kenya's matatu culture.
              </Text>
              <Text style={styles.tagline}>
                CULTURE • MUSIC • MATATU • COMMUNITY
              </Text>
            </View>

            <Text style={styles.sectionTitle}>EXPLORE NGANYA KENYA</Text>

            {features.map((item) => (
              <TouchableOpacity
                key={item.name}
                style={[styles.card, { borderLeftColor: item.color }]}
                onPress={() => setScreen(item.name)}
              >
                <Text style={styles.cardText}>
                  {item.icon}  {item.name}
                </Text>
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            ))}
          </>
        ) : (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>{screen}</Text>
            <Text style={styles.description}>
              {descriptions[screen]}
            </Text>
            <Text style={styles.coming}>
              MORE FEATURES COMING SOON 🔥
            </Text>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setScreen('Home')}
            >
              <Text style={styles.backText}>← BACK TO HOME</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      <Text style={styles.footer}>DESIGNED BY ANTOH 🇰🇪</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
    paddingHorizontal: 18,
    paddingTop: 55
  },
  header: {
    alignItems: 'center',
    marginBottom: 22
  },
  logo: {
    color: '#ff3030',
    fontSize: 27,
    fontWeight: 'bold'
  },
  subtitle: {
    color: '#ffffff',
    fontSize: 10,
    marginTop: 5
  },
  banner: {
    backgroundColor: '#b00020',
    padding: 24,
    borderRadius: 15,
    marginBottom: 24
  },
  bannerTitle: {
    color: 'white',
    fontSize: 21,
    fontWeight: 'bold'
  },
  white: {
    color: 'white',
    marginTop: 10
  },
  tagline: {
    color: '#ffffff',
    fontSize: 10,
    marginTop: 18
  },
  sectionTitle: {
    color: '#25bd66',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15
  },
  card: {
    backgroundColor: '#252525',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  cardText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  arrow: {
    color: 'white',
    fontSize: 24
  },
  content: {
    backgroundColor: '#252525',
    padding: 24,
    borderRadius: 15,
    minHeight: 250
  },
  description: {
    color: 'white',
    fontSize: 16,
    marginVertical: 20
  },
  coming: {
    color: '#25bd66',
    fontWeight: 'bold',
    marginVertical: 20
  },
  backButton: {
    backgroundColor: '#b00020',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },
  backText: {
    color: 'white',
    fontWeight: 'bold'
  },
  footer: {
    color: '#999999',
    textAlign: 'center',
    padding: 14
  }
});
