import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  ActivityIndicator,
  FlatList,
  Dimensions,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ===== COULEURS & THÈME =====
const Colors = {
  dark: '#0f172a',
  darkGray: '#1e293b',
  darkGray2: '#334155',
  cyan: '#06b6d4',
  cyan2: '#0891b2',
  green: '#10b981',
  red: '#ef4444',
  yellow: '#f59e0b',
  blue: '#3b82f6',
  lightText: '#e2e8f0',
  gray: '#94a3b8',
  grayDark: '#64748b',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.dark,
  },
  scrollView: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: Colors.darkGray,
    borderBottomWidth: 1,
    borderBottomColor: Colors.darkGray2,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.cyan,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.gray,
  },
  card: {
    backgroundColor: Colors.darkGray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.darkGray2,
  },
  button: {
    backgroundColor: Colors.cyan,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  buttonRed: {
    backgroundColor: Colors.red,
  },
  buttonGreen: {
    backgroundColor: Colors.green,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: Colors.darkGray2,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: Colors.lightText,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.darkGray2,
  },
  text: {
    color: Colors.lightText,
    fontSize: 14,
  },
  textSmall: {
    color: Colors.gray,
    fontSize: 12,
  },
  kpiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  kpiBox: {
    flex: 1,
    backgroundColor: Colors.darkGray,
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 4,
    borderLeftWidth: 3,
    borderLeftColor: Colors.cyan,
  },
  kpiLabel: {
    fontSize: 11,
    color: Colors.gray,
    marginBottom: 4,
  },
  kpiValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.cyan,
  },
});

// ===== LOGIN SCREEN =====
function LoginScreen({ setUser }) {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('Welcome123!');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Remplis tous les champs');
      return;
    }

    setLoading(true);
    try {
      const user = {
        id: 'user_' + Date.now(),
        email,
        name: email.split('@')[0],
      };

      await AsyncStorage.setItem('user', JSON.stringify(user));
      setUser(user);
    } catch (error) {
      Alert.alert('Erreur', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          {/* Logo */}
          <View style={{ alignItems: 'center', marginBottom: 40, marginTop: 40 }}>
            <View style={{
              width: 70,
              height: 70,
              backgroundColor: Colors.cyan,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Text style={{ fontSize: 40 }}>⚡</Text>
            </View>
            <Text style={{ ...styles.headerTitle, marginBottom: 4 }}>ROBOT TRADING</Text>
            <Text style={styles.headerSubtitle}>Application Mobile Expo</Text>
          </View>

          {/* Form */}
          <View>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={Colors.gray}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <TextInput
              style={styles.input}
              placeholder="Mot de passe"
              placeholderTextColor={Colors.gray}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity 
              style={styles.button} 
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Se Connecter</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Info */}
          <View style={styles.card}>
            <Text style={{ ...styles.text, fontWeight: 'bold', marginBottom: 8 }}>
              ℹ️ Accès Rapide
            </Text>
            <Text style={styles.textSmall}>Email: test@example.com</Text>
            <Text style={styles.textSmall}>Password: Welcome123!</Text>
            <Text style={{ ...styles.textSmall, marginTop: 12 }}>
              Les identifiants sont préremplis. Clique "Se Connecter"!
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ===== OVERVIEW SCREEN =====
function OverviewScreen({ account, robotActive, setRobotActive }) {
  const [marketData, setMarketData] = useState({
    'EUR/USD': { price: 1.08, change: 0.5, confidence: 72 },
    'BTC/USD': { price: 45000, change: 1.5, confidence: 68 },
    'AAPL': { price: 180, change: 0.8, confidence: 65 },
  });

  // Simuler les données de marché
  useEffect(() => {
    if (!robotActive) return;

    const interval = setInterval(() => {
      setMarketData(prev => ({
        'EUR/USD': {
          price: prev['EUR/USD'].price * (1 + (Math.random() - 0.5) * 0.01),
          change: (Math.random() - 0.5) * 2,
          confidence: Math.random() * 100,
        },
        'BTC/USD': {
          price: prev['BTC/USD'].price * (1 + (Math.random() - 0.5) * 0.02),
          change: (Math.random() - 0.5) * 3,
          confidence: Math.random() * 100,
        },
        'AAPL': {
          price: prev['AAPL'].price * (1 + (Math.random() - 0.5) * 0.015),
          change: (Math.random() - 0.5) * 2,
          confidence: Math.random() * 100,
        },
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [robotActive]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{account.name}</Text>
        <Text style={styles.headerSubtitle}>
          {account.broker.toUpperCase()} • {account.type === 'paper' ? 'Paper Trading' : 'Live Trading'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollView}>
        {/* Status & Controls */}
        <View style={{ ...styles.card, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: robotActive ? Colors.green : Colors.gray,
              marginRight: 8,
            }} />
            <Text style={styles.text}>{robotActive ? 'ACTIF' : 'INACTIF'}</Text>
          </View>

          <TouchableOpacity
            style={{
              ...styles.button,
              paddingVertical: 10,
              paddingHorizontal: 16,
              marginBottom: 0,
              backgroundColor: robotActive ? Colors.red : Colors.green,
            }}
            onPress={() => setRobotActive(!robotActive)}
          >
            <Text style={styles.buttonText}>
              {robotActive ? 'ARRÊTER' : 'DÉMARRER'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* KPIs */}
        <View style={styles.kpiContainer}>
          <View style={styles.kpiBox}>
            <Text style={styles.kpiLabel}>Balance</Text>
            <Text style={styles.kpiValue}>${account.balance.toFixed(0)}</Text>
          </View>
          <View style={styles.kpiBox}>
            <Text style={styles.kpiLabel}>Equity</Text>
            <Text style={{ ...styles.kpiValue, color: Colors.green }}>
              ${account.equity.toFixed(0)}
            </Text>
          </View>
          <View style={styles.kpiBox}>
            <Text style={styles.kpiLabel}>Trades</Text>
            <Text style={styles.kpiValue}>{account.trades.length}</Text>
          </View>
        </View>

        {/* Market Data */}
        <Text style={{ ...styles.text, fontWeight: 'bold', marginBottom: 12 }}>
          Marché en Temps Réel
        </Text>

        {Object.entries(marketData).map(([asset, data]) => (
          <View key={asset} style={styles.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ ...styles.text, fontWeight: 'bold', marginBottom: 4 }}>{asset}</Text>
                <Text style={styles.textSmall}>Confiance: {data.confidence.toFixed(0)}%</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ ...styles.text, fontWeight: 'bold' }}>
                  ${typeof data.price === 'number' ? data.price.toFixed(2) : '0.00'}
                </Text>
                <Text style={{
                  ...styles.textSmall,
                  color: data.change > 0 ? Colors.green : Colors.red,
                }}>
                  {data.change > 0 ? '+' : ''}{data.change.toFixed(2)}%
                </Text>
              </View>
            </View>
          </View>
        ))}

        {/* Info */}
        <View style={styles.card}>
          <Text style={{ ...styles.text, fontWeight: 'bold', marginBottom: 8 }}>
            💡 Conseils
          </Text>
          <Text style={styles.textSmall}>
            • Clique "DÉMARRER" pour activer le robot{'\n'}
            • Les données de marché se mettent à jour en temps réel{'\n'}
            • Explore les autres onglets (Positions, Historique, Paramètres)
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ===== POSITIONS SCREEN =====
function PositionsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Positions</Text>
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <MaterialCommunityIcons name="briefcase" size={48} color={Colors.gray} />
        <Text style={{ ...styles.text, marginTop: 16 }}>Aucune position ouverte</Text>
        <Text style={{ ...styles.textSmall, marginTop: 8, textAlign: 'center' }}>
          Les positions apparaîtront ici une fois{'\n'}que le robot aura exécuté des trades
        </Text>
      </View>
    </SafeAreaView>
  );
}

// ===== HISTORY SCREEN =====
function HistoryScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Historique</Text>
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <MaterialCommunityIcons name="history" size={48} color={Colors.gray} />
        <Text style={{ ...styles.text, marginTop: 16 }}>Aucun historique</Text>
        <Text style={{ ...styles.textSmall, marginTop: 8, textAlign: 'center' }}>
          L'historique des trades{'\n'}s'affichera ici
        </Text>
      </View>
    </SafeAreaView>
  );
}

// ===== SETTINGS SCREEN =====
function SettingsScreen({ user, onLogout }) {
  const [riskPercent, setRiskPercent] = useState(2);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Paramètres</Text>
        </View>

        {/* User Info */}
        <View style={styles.card}>
          <Text style={{ ...styles.text, fontWeight: 'bold', marginBottom: 4 }}>
            👤 Compte
          </Text>
          <Text style={styles.textSmall}>{user.email}</Text>
          <Text style={{ ...styles.textSmall, marginTop: 4 }}>
            ID: {user.id.slice(0, 15)}...
          </Text>
        </View>

        {/* Robot Settings */}
        <Text style={{ ...styles.text, fontWeight: 'bold', marginBottom: 12, marginTop: 16 }}>
          ⚙️ Configuration Robot
        </Text>

        <View style={styles.card}>
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={styles.text}>Risque par Trade</Text>
              <Text style={{ ...styles.text, fontWeight: 'bold', color: Colors.cyan }}>
                {riskPercent}%
              </Text>
            </View>
            <View style={{
              height: 4,
              backgroundColor: Colors.darkGray2,
              borderRadius: 2,
              overflow: 'hidden',
            }}>
              <View style={{
                height: '100%',
                width: `${(riskPercent / 5) * 100}%`,
                backgroundColor: Colors.cyan,
              }} />
            </View>
          </View>

          <View style={styles.card}>
            <Text style={{ ...styles.text, fontWeight: 'bold', marginBottom: 8 }}>
              ℹ️ À Propos
            </Text>
            <Text style={styles.textSmall}>
              Ceci est une application Expo Go{'\n'}
              pour Android (Pixel 6 Pro).{'\n'}
              {'\n'}
              Version: 1.0.0{'\n'}
              Platform: React Native
            </Text>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={{ ...styles.button, backgroundColor: Colors.red, marginTop: 24 }}
          onPress={() => {
            Alert.alert('Déconnexion', 'Es-tu sûr?', [
              { text: 'Annuler', style: 'cancel' },
              { text: 'Déconnecter', onPress: onLogout, style: 'destructive' },
            ]);
          }}
        >
          <Text style={styles.buttonText}>Déconnexion</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// ===== MAIN TABS =====
function MainTabs({ user, onLogout }) {
  const [robotActive, setRobotActive] = useState(false);

  const account = {
    id: 'account_1',
    name: 'Trading Demo',
    broker: 'binance',
    balance: 50000,
    equity: 50000,
    type: 'paper',
    trades: [],
    positions: [],
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.darkGray,
          borderTopColor: Colors.darkGray2,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: Colors.cyan,
        tabBarInactiveTintColor: Colors.gray,
      }}
    >
      <Tab.Screen
        name="Overview"
        options={{
          tabBarLabel: 'Vue',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="chart-box" size={24} color={color} />,
        }}
      >
        {() => (
          <OverviewScreen
            account={account}
            robotActive={robotActive}
            setRobotActive={setRobotActive}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Positions"
        options={{
          tabBarLabel: 'Positions',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="briefcase" size={24} color={color} />,
        }}
        component={PositionsScreen}
      />

      <Tab.Screen
        name="History"
        options={{
          tabBarLabel: 'Historique',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="history" size={24} color={color} />,
        }}
        component={HistoryScreen}
      />

      <Tab.Screen
        name="Settings"
        options={{
          tabBarLabel: 'Paramètres',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="cog" size={24} color={color} />,
        }}
      >
        {() => <SettingsScreen user={user} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

// ===== APP PRINCIPALE =====
export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Erreur chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.dark, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={Colors.cyan} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={Colors.dark} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen
            name="Login"
            options={{ animationEnabled: false }}
          >
            {() => <LoginScreen setUser={setUser} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen
            name="Main"
            options={{ animationEnabled: false }}
          >
            {() => <MainTabs user={user} onLogout={handleLogout} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
