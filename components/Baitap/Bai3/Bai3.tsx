import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import { Lightbulb, LightbulbOff } from 'lucide-react-native';

export default function Bai3() {
  const [isLightOn, setIsLightOn] = useState(false);

  const toggleLight = () => {
    setIsLightOn(prev => !prev); 
  };

  const backgroundColor = isLightOn ? '#fff8e1' : '#282c34';

  const iconColor = isLightOn ? '#ffc107' : '#9e9e9e';
  const buttonColor = isLightOn ? '#ff9800' : '#2196f3';
  const buttonText = isLightOn ? 'TẮT ĐÈN' : 'BẬT ĐÈN';
  return (
    <View style={[styles.container, { backgroundColor: backgroundColor }]}>
        
        <View style={styles.iconWrapper}>
            {isLightOn ? (
                <Lightbulb size={180} color={iconColor} strokeWidth={1.5} />
            ) : (
                <LightbulbOff size={180} color={iconColor} strokeWidth={1.5} />
            )}
        </View>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: buttonColor }]}
          onPress={toggleLight}
        >
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginLeft:500,
    marginRight:500,
    marginTop:100
  },
  iconWrapper: {
    marginBottom: 50,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

