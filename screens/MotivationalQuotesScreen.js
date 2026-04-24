// screens/MotivationalQuotesScreen.js
// Optional Feature: Fetches motivational quotes from a free public API (quotable.io)

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';

// Fallback dummy quotes in case the API is unreachable
const FALLBACK_QUOTES = [
  { content: 'The only bad workout is the one that didn\'t happen.', author: 'Joe Cirulli' },
  { content: 'Take care of your body. It\'s the only place you have to live.', author: 'Jim Rohn' },
  { content: 'You will have to make up for the smallness of your size by your courage and selfless devotion to duty, for it is not the life that matters, but the courage, fortitude, and determination you bring to it. ', author: 'Muhammad Ali Jinnah' },
  { content: 'The pain you feel today will be the strength you feel tomorrow.', author: 'Arnold Schwarzenegger' },
  { content: 'Push yourself because no one else is going to do it for you.', author: 'Deb Sofield' },
  { content: 'Your body can stand almost anything. It\'s your mind that you have to convince.', author: 'Crumble Cook' },
  { content: 'Don\'t wish for it. Work for it.', author: 'Jim Rohn' },
  { content: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
];

const CARD_COLORS = [
  ['#1E3A5F', '#2E6DA4'],
  ['#27AE60', '#1E8449'],
  ['#8E44AD', '#6C3483'],
  ['#E67E22', '#CA6F1E'],
  ['#2980B9', '#1A5276'],
  ['#16A085', '#0E6655'],
];

export default function MotivationalQuotesScreen({ navigation }) {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchQuotes = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      // Free public API — no key needed
      const response = await fetch(
        'https://api.quotable.io/quotes/random?limit=6&tags=inspirational|motivational|success',
        { signal: AbortSignal.timeout(6000) }
      );
      if (!response.ok) throw new Error('API error');
      const data = await response.json();
      setQuotes(data);
    } catch (error) {
      // Use fallback quotes if API is down
      const shuffled = [...FALLBACK_QUOTES].sort(() => Math.random() - 0.5).slice(0, 6);
      setQuotes(shuffled);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Motivation</Text>
        <View style={{ width: 40 }} />
      </View>

      <Text style={styles.subtitle}>Let these words fuel your next workout!</Text>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1E3A5F" />
          <Text style={styles.loadingText}>Fetching quotes...</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {quotes.map((quote, index) => {
            const [startColor, endColor] = CARD_COLORS[index % CARD_COLORS.length];
            return (
              <View
                key={index}
                style={[styles.quoteCard, { backgroundColor: startColor }]}
              >
                <Text style={styles.quoteIcon}>"</Text>
                <Text style={styles.quoteText}>{quote.content}</Text>
                <View style={styles.quoteFooter}>
                  <View style={styles.divider} />
                  <Text style={styles.quoteAuthor}>— {quote.author}</Text>
                </View>
              </View>
            );
          })}

          {/* Refresh Button */}
          <TouchableOpacity
            style={styles.refreshBtn}
            onPress={() => fetchQuotes(true)}
            disabled={refreshing}
          >
            {refreshing ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.refreshBtnText}>Get New Quotes</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6FA' },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
    backgroundColor: '#1E3A5F',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: { color: '#FFF', fontSize: 20, fontWeight: '700' },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: '700' },
  subtitle: {
    textAlign: 'center',
    color: '#888',
    fontSize: 13,
    marginVertical: 14,
    paddingHorizontal: 20,
  },

  // Loading
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: '#888', marginTop: 12, fontSize: 14 },

  // Scroll / Cards
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  quoteCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  quoteIcon: { fontSize: 48, color: 'rgba(255,255,255,0.3)', lineHeight: 48 },
  quoteText: {
    color: '#FFF',
    fontSize: 16,
    lineHeight: 25,
    fontStyle: 'italic',
    fontWeight: '500',
    marginTop: 6,
  },
  quoteFooter: { marginTop: 14 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.25)', marginBottom: 10 },
  quoteAuthor: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600' },

  // Refresh
  refreshBtn: {
    backgroundColor: '#1E3A5F',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  refreshBtnText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
});
