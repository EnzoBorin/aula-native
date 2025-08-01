import { StyleSheet, Image, TextInput, Button } from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabTwoScreen() {
  const [nome, setNome] = useState('Enzo');
  const [sobrenome, setSobrenome] = useState('Borin');
  const [cpf, setCpf] = useState('44.444.444/0001-44');
  const [email, setEmail] = useState('exemplo@mail.com');
  const [telefone, setTelefone] = useState('(11) 3325-5577');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aba Um</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image
        style={{ 
          width: 100,
          height: 150
        }}
      source={require('@/assets/images/download (1).jpg')}
      />
      <TextInput
       style={{
       fontSize: 30
       }}
       value={nome}
       onChangeText={setNome}
       />
       <TextInput
       style={{
              fontSize: 30
            }}
            value={sobrenome}
            onChangeText={setSobrenome}
            inputMode='text'
            />
            <TextInput
            style={{
              fontSize: 30
            }}
            value={cpf}
            onChangeText={setCpf}
            inputMode='numeric'
            />
            <TextInput
            style={{
              fontSize: 30
            }}
            value={telefone}
            onChangeText={setTelefone}
            inputMode='numeric'
            />
             <TextInput
              style={{
              fontSize: 30
              }}
              value={email}
              onChangeText={setEmail}
              inputMode='email'
              />
               <Button 
               title='Enviar'
               onPress={() => {  alert(nome + ' ' + sobrenome + ' ' + cpf + ' ' + email + ' ' + telefone);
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
