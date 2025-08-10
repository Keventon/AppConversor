import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "./src/components/Button";
import { styles } from "./src/styles/app.styles";
import { currencies } from "./src/constants/currencies";
import { Input } from "./src/components/Input";
import { useState } from "react";
import { ResultCard } from "./src/components/ResultCard";
import { exchangeRateApi } from "./src/services/api";
import { convertCurrency } from "./src/utils/convertCurrency";
import { colors } from "./src/styles/colors";

export default function App() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("BRL");
  const [result, setResult] = useState("");
  const [exchangeRate, setExchangeRate] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchExchangeRate() {
    setLoading(true);
    try {
      const response = await exchangeRateApi(fromCurrency);

      const rate = response.rates[toCurrency];

      const resultAmount = convertCurrency(amount, rate);
      setResult(resultAmount);
      setExchangeRate(rate);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  function handleAmount() {
    if (amount === "") {
      setResult("");
      setExchangeRate(null);
      return Alert.alert("Atenção", "Digite um valor para converter");
    }

    setAmount(amount);
    fetchExchangeRate();
  }

  function swapCurrency() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult("");
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View>
            <Text style={styles.title}>Conversor de moedas</Text>
            <Text style={styles.subtitle}>
              Converta valores entre diferentes moedas
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>De:</Text>
            <View style={styles.currencyGrid}>
              {currencies.map((currency) => (
                <Button
                  key={currency.code}
                  title={currency.code}
                  variant="primary"
                  onPress={() => setFromCurrency(currency.code)}
                  isSelected={currency.code === fromCurrency}
                />
              ))}
            </View>

            <Input
              onChangeText={setAmount}
              keyboardType="numeric"
              label="Valor: "
            />

            <TouchableOpacity style={styles.swapButton} onPress={swapCurrency}>
              <Text style={styles.swapButtonText}>↑↓</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Para:</Text>

            <View style={styles.currencyGrid}>
              {currencies.map((currency) => (
                <Button
                  key={currency.code}
                  title={currency.code}
                  variant="secondary"
                  onPress={() => setToCurrency(currency.code)}
                  isSelected={currency.code === toCurrency}
                />
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.convertButton,
              (!amount || loading) && styles.convertButtonDisable,
            ]}
            onPress={handleAmount}
            disabled={loading || !amount}
          >
            {loading ? (
              <ActivityIndicator color={colors.text} />
            ) : (
              <Text style={styles.convertButtonText}>Converter</Text>
            )}
          </TouchableOpacity>

          {result && (
            <ResultCard
              currencies={currencies}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              result={result}
              exchangeRate={exchangeRate}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
