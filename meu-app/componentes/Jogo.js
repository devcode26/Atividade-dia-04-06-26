import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Jogo({ jogo, navigation }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detalhes', { jogo })}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: jogo.imagem }}
        style={styles.imagem}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.nome}>{jogo.nome}</Text>
        <Text style={styles.detalhe}>Categoria: {jogo.categoria}</Text>
        <Text style={styles.detalhe}>Plataforma: {jogo.plataforma}</Text>
        <Text style={styles.detalhe}>Data: {jogo.data}</Text>
        <View style={styles.botao}>
          <Text style={styles.botaoTexto}>Ver detalhes</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    width: '92%',
    alignSelf: 'center',
    marginVertical: 10,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  imagem: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: 15,
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 6,
  },
  detalhe: {
    fontSize: 14,
    color: '#555',
    marginBottom: 3,
  },
  botao: {
    backgroundColor: '#2563eb',
    padding: 10,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});