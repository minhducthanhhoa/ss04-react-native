import React, { useMemo, useState } from 'react'
import { StyleSheet, View, Text } from 'react-native';
import CurrencyInput from './CurrencyInput';

const EXCHANGE_RATE = 25000;
export default function CurrencyConverter() {
    const [amount, setAmount] = useState(''); 
  const [currencyType, setCurrencyType] = useState('VND'); 

  const convertVNDToUSD = (vnd: any) => {
    const numVND = parseFloat(vnd) || 0;
    const usd = numVND / EXCHANGE_RATE;
    return usd.toFixed(2);
  };

  const convertUSDTovND = (usd: any) => {
    const numUSD = parseFloat(usd) || 0;
    const vnd = numUSD * EXCHANGE_RATE;
    return Math.round(vnd).toString();
  };

  const handleVNDChange = (newVND: any) => {
    setAmount(newVND);
    setCurrencyType('VND');
  };

  const handleUSDChange = (newUSD:any) => {
    setAmount(newUSD);
    setCurrencyType('USD');
  };

  const [vndValue, usdValue] = useMemo(() => {
    if (!amount) {
      return ['', '']; 
    }

    if (currencyType === 'VND') {
      const newUSD = convertVNDToUSD(amount);
      return [amount, newUSD];
    } else {
      const newVND = convertUSDTovND(amount);
      return [newVND, amount];
    }
  }, [amount, currencyType]);
  return (
    <View style={styles.container}>
        <Text style={styles.header}>Chuyển đổi tiền tệ</Text>
        <CurrencyInput
          currency="VND"
          value={vndValue} 
          onValueChange={handleVNDChange} 
        />

        <CurrencyInput
          currency="USD"
          value={usdValue} 
          onValueChange={handleUSDChange} 
        />
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
    justifyContent: "center"
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
});
