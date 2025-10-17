// App.js
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import axios from 'axios';

const API_KEY = 'SUA_CHAVE_API_AQUI'; // Substitua pela sua chave da OpenWeatherMap
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export default function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeatherData = async () => {
    if (!city.trim()) {
      setError('Por favor, digite o nome de uma cidade');
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      const response = await axios.get(API_URL, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric', // Para temperatura em Celsius
          lang: 'pt_br' // Para textos em português
        }
      });

      setWeatherData(response.data);
    } catch (err) {
      if (err.response) {
        // Erro da API
        if (err.response.status === 404) {
          setError('Cidade não encontrada. Verifique o nome e tente novamente.');
        } else if (err.response.status === 401) {
          setError('Chave de API inválida. Verifique sua configuração.');
        } else {
          setError('Erro ao buscar dados da cidade.');
        }
      } else if (err.request) {
        // Erro de rede
        setError('Erro de conexão. Verifique sua internet e tente novamente.');
      } else {
        // Outros erros
        setError('Ocorreu um erro inesperado.');
      }
    } finally {
      setLoading(false);
    }
  };

  const kelvinToCelsius = (kelvin) => {
    return (kelvin - 273.15).toFixed(1);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Previsão do Tempo</Text>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Digite o nome da cidade"
            placeholderTextColor="#999"
            value={city}
            onChangeText={setCity}
            onSubmitEditing={fetchWeatherData}
            returnKeyType="search"
          />
          
          <TouchableOpacity 
            style={styles.button}
            onPress={fetchWeatherData}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Buscando...' : 'Buscar'}
            </Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Buscando dados...</Text>
          </View>
        )}

        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {weatherData && !loading && (
          <View style={styles.weatherContainer}>
            <Text style={styles.cityName}>{weatherData.name}, {weatherData.sys.country}</Text>
            
            <View style={styles.weatherInfo}>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Temperatura</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.main.temp}°C
                </Text>
              </View>
              
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Sensação Térmica</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.main.feels_like}°C
                </Text>
              </View>
              
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Humidade</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.main.humidity}%
                </Text>
              </View>
              
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Condição</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.weather[0].description}
                </Text>
              </View>
              
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Pressão</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.main.pressure} hPa
                </Text>
              </View>
              
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Vento</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.wind.speed} m/s
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  errorText: {
    color: '#c62828',
    fontSize: 16,
  },
  weatherContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  weatherInfo: {
    gap: 15,
  },
  weatherItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  weatherLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  weatherValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});