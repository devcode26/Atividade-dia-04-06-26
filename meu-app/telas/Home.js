import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import Jogo from '../componentes/Jogo';

const jogos = [
  {
    id: '1',
    nome: 'TopSpin 2K25',
    categoria: 'Esporte',
    plataforma: 'PS5, Xbox Series e PC',
    descricao: 'Simulador de tenis com atletas profissionais e graficos realistas.',
    imagem: 'https://i.imgur.com/qEG6y8T.jpeg',
    data: '01/06/2026',
  },
  {
    id: '2',
    nome: 'NBA 2K25',
    categoria: 'Basquete',
    plataforma: 'PS5, Xbox Series e PC',
    descricao: 'Simulador oficial da NBA com modos online e carreira.',
    imagem: 'https://i.imgur.com/I0lhPCE.jpeg',
    data: '01/06/2026',
  },
  {
    id: '3',
    nome: 'Counter-Strike 2',
    categoria: 'FPS',
    plataforma: 'PC',
    descricao: 'Jogo de tiro competitivo desenvolvido pela Valve.',
    imagem: 'https://i.imgur.com/n5rOiXM.jpeg',
    data: '01/06/2026',
  },
  {
    id: '4',
    nome: 'EA Sports FC 26',
    categoria: 'Futebol',
    plataforma: 'PS5, Xbox Series e PC',
    descricao: 'Simulador de futebol com clubes e jogadores licenciados.',
    imagem: 'https://i.imgur.com/shQy5DH.jpeg',
    data: '01/06/2026',
  },
  {
    id: '5',
    nome: 'Free Fire',
    categoria: 'Battle Royale',
    plataforma: 'Android e iOS',
    descricao: 'Jogo de sobrevivencia onde vence o ultimo jogador restante.',
    imagem: 'https://i.imgur.com/rNA9sbJ.jpeg',
    data: '01/06/2026',
  },
  {
    id: '6',
    nome: 'Red Dead Redemption 2',
    categoria: 'Acao e Aventura',
    plataforma: 'PS4, Xbox One e PC',
    descricao: 'Acompanhe Arthur Morgan em uma jornada epica pelo Velho Oeste.',
    imagem: 'https://i.imgur.com/YZZFSAY.jpeg',
    data: '01/06/2026',
  },
  {
    id: '7',
    nome: 'Grand Theft Auto V',
    categoria: 'Acao',
    plataforma: 'PS5, Xbox Series e PC',
    descricao: 'Mundo aberto com missoes, exploracao e modo online.',
    imagem: 'https://i.imgur.com/kYlUu5H.png',
    data: '01/06/2026',
  },
  {
    id: '8',
    nome: 'Minecraft',
    categoria: 'Sandbox',
    plataforma: 'Multiplataforma',
    descricao: 'Jogo de construcao e sobrevivencia em um mundo de blocos infinito.',
    imagem: 'https://i.imgur.com/9xQkph5.jpeg',
    data: '02/06/2026',
  },
  {
    id: '9',
    nome: 'Fortnite',
    categoria: 'Battle Royale',
    plataforma: 'Multiplataforma',
    descricao: 'Battle royale gratuito com construcao e batalhas entre 100 jogadores.',
    imagem: 'https://i.imgur.com/6Zd9tHs.jpeg',
    data: '02/06/2026',
  },
  {
    id: '10',
    nome: 'Elden Ring',
    categoria: 'RPG',
    plataforma: 'PS5, Xbox Series e PC',
    descricao: 'RPG de acao desafiador criado por FromSoftware e George R.R. Martin.',
    imagem: 'https://i.imgur.com/7X2VGQZ.jpeg',
    data: '03/06/2026',
  },
  {
    id: '11',
    nome: 'Cyberpunk 2077',
    categoria: 'RPG',
    plataforma: 'PS5, Xbox Series e PC',
    descricao: 'RPG futurista de mundo aberto ambientado na cidade de Night City.',
    imagem: 'https://i.imgur.com/mKFhxHD.jpeg',
    data: '04/06/2026',
  },
  {
    id: '12',
    nome: 'Valorant',
    categoria: 'FPS',
    plataforma: 'PC',
    descricao: 'FPS tatico competitivo com agentes de habilidades especiais.',
    imagem: 'https://i.imgur.com/YnkfL9t.jpeg',
    data: '05/06/2026',
  },
  {
    id: '13',
    nome: 'The Sims 4',
    categoria: 'Simulacao',
    plataforma: 'PC',
    descricao: 'Simulador de vida onde voce cria e controla personagens do zero.',
    imagem: 'https://i.imgur.com/bRvmSxP.jpeg',
    data: '06/06/2026',
  },
  {
    id: '14',
    nome: 'Apex Legends',
    categoria: 'Battle Royale',
    plataforma: 'Multiplataforma',
    descricao: 'Battle royale por equipes com personagens de habilidades unicas.',
    imagem: 'https://i.imgur.com/dPXfZaB.jpeg',
    data: '07/06/2026',
  },
  {
    id: '15',
    nome: 'Hades',
    categoria: 'Roguelike',
    plataforma: 'PC e Nintendo Switch',
    descricao: 'Fuja do submundo grego em um roguelike com narrativa excelente.',
    imagem: 'https://i.imgur.com/KpQ8YzN.jpeg',
    data: '08/06/2026',
  },
  {
    id: '16',
    nome: 'Stardew Valley',
    categoria: 'Simulacao',
    plataforma: 'PC e Mobile',
    descricao: 'Cuide de uma fazenda, faca amigos e explore masmorras encantadoras.',
    imagem: 'https://i.imgur.com/LmR3wXQ.jpeg',
    data: '09/06/2026',
  },
  {
    id: '17',
    nome: 'Among Us',
    categoria: 'Multiplayer',
    plataforma: 'Multiplataforma',
    descricao: 'Jogo social de deducao onde impostores sabotam a tripulacao.',
    imagem: 'https://i.imgur.com/VkRtqPJ.jpeg',
    data: '10/06/2026',
  },
  {
    id: '18',
    nome: 'Hollow Knight',
    categoria: 'Metroidvania',
    plataforma: 'PC e Nintendo Switch',
    descricao: 'Aventura de acao e exploracao em um reino de insetos subterraneo.',
    imagem: 'https://i.imgur.com/nXGpqHT.jpeg',
    data: '11/06/2026',
  },
  {
    id: '19',
    nome: 'Rocket League',
    categoria: 'Esportes',
    plataforma: 'Multiplataforma',
    descricao: 'Futebol com carros turbinados em arenas futuristas.',
    imagem: 'https://i.imgur.com/TpWqLsM.jpeg',
    data: '12/06/2026',
  },
  {
    id: '20',
    nome: 'Celeste',
    categoria: 'Plataforma',
    plataforma: 'PC e Nintendo Switch',
    descricao: 'Plataforma preciso e emocionante sobre superar seus proprios limites.',
    imagem: 'https://i.imgur.com/QrKjXvN.jpeg',
    data: '13/06/2026',
  },
];

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={jogos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Jogo jogo={item} navigation={navigation} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eceff1',
  },
});