import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

export default function Estatisticas() {
  const [curtidas, setCurtidas] = useState(0);
  const [comentarios, setComentarios] = useState(0);
  const [comentario, setComentario] = useState('');
  const [favorito, setFavorito] = useState(false);

  const enviarComentario = () => {
    if (comentario.trim() !== '') {
      setComentarios(comentarios + 1);
      setComentario('');
      Alert.alert(
        'Sucesso',
        'Comentário enviado com sucesso!'
      );
    }
  };

  return (
    <View
      style={{
        marginTop: 15,
        borderTopWidth: 1,
        borderColor: '#ddd',
        paddingTop: 10,
      }}
    >
      <Text>👍 Curtidas: {curtidas}</Text>

      <TouchableOpacity
        style={{
          backgroundColor: '#222',
          padding: 10,
          borderRadius: 8,
          marginTop: 8,
        }}
        onPress={() =>
          setCurtidas(curtidas + 1)
        }
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
          }}
        >
          Curtir
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: '#222',
          padding: 10,
          borderRadius: 8,
          marginTop: 8,
        }}
        onPress={() => {
          if (curtidas > 0) {
            setCurtidas(curtidas - 1);
          }
        }}
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
          }}
        >
          Descurtir
        </Text>
      </TouchableOpacity>

      <Text style={{ marginTop: 10 }}>
        💬 Comentários: {comentarios}
      </Text>

      <TextInput
        placeholder="Digite um comentário..."
        value={comentario}
        onChangeText={setComentario}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          borderRadius: 8,
          marginTop: 8,
        }}
      />

      <TouchableOpacity
        style={{
          backgroundColor: '#28a745',
          padding: 10,
          borderRadius: 8,
          marginTop: 8,
        }}
        onPress={enviarComentario}
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
          }}
        >
          Enviar Comentário
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: favorito
            ? '#FFD700'
            : '#222',
          padding: 10,
          borderRadius: 8,
          marginTop: 8,
        }}
        onPress={() =>
          setFavorito(!favorito)
        }
      >
        <Text
          style={{
            textAlign: 'center',
            color: favorito ? '#000' : '#fff',
          }}
        >
          {favorito
            ? '⭐ Favoritado'
            : '☆ Favoritar'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}