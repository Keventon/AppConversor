import { Text, View } from "react-native";
import { styles } from "./styles";

type Props = {
  exchangeRate: number | null;
  result: string;
  fromCurrency: string;
  toCurrency: string;
  currencies: { code: string; name: string; symbol: string }[];
};

export function ResultCard({
  exchangeRate,
  currencies,
  fromCurrency,
  result,
  toCurrency,
}: Props) {
  const toSymbol = currencies.find(
    (currency) => currency.code === toCurrency
  )?.symbol;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Resultado:</Text>
      <Text style={styles.amount}>
        {toSymbol} {result}
      </Text>
      <Text style={styles.rate}>
        Taxa de câmbio 1: {fromCurrency} = {exchangeRate?.toFixed(4)}{" "}
        {toCurrency}
      </Text>
    </View>
  );
}
