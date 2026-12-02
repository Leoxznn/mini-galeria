import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Pressable,
  Alert,
  Dimensions,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const NUM_COLUNAS = 3;
const ESPACO = 4;
const TAMANHO =
  (Dimensions.get('window').width - ESPACO * (NUM_COLUNAS + 1)) / NUM_COLUNAS;

export default function App() {
  // 1. Em vez de uma só "foto", guardamos uma lista de "fotos"
  const [fotos, setFotos] = useState([]);

  // 2. Cada foto nova entra no início da lista
  function adicionarFoto(uri) {
    setFotos((atuais) => [uri, ...atuais]);
  }

  async function tirarFoto() {
    const { granted } = await ImagePicker.requestCameraPermissionsAsync();
    if (!granted) {
      Alert.alert('Permissão negada', 'É preciso permitir o acesso à câmara.');
      return;
    }
    const resultado = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!resultado.canceled) {
      adicionarFoto(resultado.assets[0].uri);
    }
  }

  async function escolherDaGaleria() {
    const { granted } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!granted) {
      Alert.alert('Permissão negada', 'É preciso permitir o acesso à galeria.');
      return;
    }
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!resultado.canceled) {
      adicionarFoto(resultado.assets[0].uri);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mini-galeria</Text>
      <Text style={styles.contador}>{fotos.length} foto(s)</Text>

      <View style={styles.botoes}>
        <Pressable style={styles.botao} onPress={tirarFoto}>
          <Text style={styles.textoBotao}>Tirar foto</Text>
        </Pressable>
        <Pressable style={styles.botao} onPress={escolherDaGaleria}>
          <Text style={styles.textoBotao}>Galeria</Text>
        </Pressable>
      </View>

      {/* 3. Mostrar tudo numa FlatList com 3 colunas */}
      <FlatList
        data={fotos}
        numColumns={NUM_COLUNAS}
        keyExtractor={(uri) => uri}
        contentContainerStyle={styles.grelha}
        ListEmptyComponent={
          <Text style={styles.vazio}>Ainda não há fotos.</Text>
        }
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.miniatura} />
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  contador: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 12,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#f4a261',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  grelha: {
    padding: ESPACO / 2,
  },
  miniatura: {
    width: TAMANHO,
    height: TAMANHO,
    margin: ESPACO / 2,
    borderRadius: 4,
    backgroundColor: '#eee',
  },
  vazio: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
  },
});
