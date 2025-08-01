import { StyleSheet, Image, TextInput, Button } from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabTwoScreen() {
  const [texto, setTexto] = useState('Olá mundo!');
  const [email, setEmail] = useState('exemplo@mail.com');
  const [telefone, setTelefone] = useState('(11) 3325-5577');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aba Dois</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image
        style={{ 
          width: 50,
          height: 50
        }}
        source={{
          uri: 'https://reactnative.dev/img/tiny_logo.png?authuser=0'
        }}
        />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={texto}
        onChangeText={setTexto}
      />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={email}
        onChangeText={setEmail}
        inputMode='email'
        />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={texto}
        onChangeText={setTexto}
        />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={telefone}
        onChangeText={setTelefone}
        inputMode='numeric'
        />
        <Button 
        title='Enviar'
        onPress={() => {  alert(texto + ' ' + email + ' ' + telefone);
        }}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
