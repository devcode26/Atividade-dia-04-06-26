import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Estatisticas from '../componentes/Estatisticas';

export default function Detalhes({ route }) {
  const { jogo } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: jogo.imagem }}
        style={styles.imagem}
        resizeMode="cover"
      />
      <View style={styles.conteudo}>
        <Text style={styles.nome}>{jogo.nome}</Text>
        <Text style={styles.detalhe}>🎮 Categoria: {jogo.categoria}</Text>
        <Text style={styles.detalhe}>🖥️ Plataforma: {jogo.plataforma}</Text>
        <Text style={styles.detalhe}>📅 Data: {jogo.data}</Text>
        <Text style={styles.descricao}>{jogo.descricao}</Text>
        <Estatisticas />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  imagem: {
    width: '100%',
    height: 280,
  },
  conteudo: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
  },
  nome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 10,
  },
  detalhe: {
    fontSize: 15,
    color: '#555',
    marginBottom: 5,
  },
  descricao: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    marginTop: 12,
    marginBottom: 8,
  },
});