import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ListRenderItemInfo,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Gasto, RootStackParamList } from '../../App';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Lista'>;
  gastos: Gasto[];
  excluirGasto: (id: string) => void;
};

export default function ListaGastosScreen({ navigation, gastos, excluirGasto }: Props) {
  const total = gastos.reduce((acc, g) => acc + g.valor, 0);

  const renderItem = ({ item }: ListRenderItemInfo<Gasto>) => (
    <View style={styles.item}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemDescricao}>{item.descricao}</Text>
        <Text style={styles.itemValor}>
          R$ {item.valor.toFixed(2)}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.btnExcluir}
        onPress={() => excluirGasto(item.id)}
        activeOpacity={0.7}
      >
        <Text style={styles.btnExcluirTexto}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>💸 Caderneta</Text>
        <Text style={styles.headerSubtitulo}>Controle seus gastos</Text>
      </View>

      {/* Card Total */}
      <View style={styles.cardTotal}>
        <Text style={styles.cardTotalLabel}>Total gasto</Text>
        <Text style={styles.cardTotalValor}>R$ {total.toFixed(2)}</Text>
        <Text style={styles.cardTotalItens}>
          {gastos.length} {gastos.length === 1 ? 'item' : 'itens'}
        </Text>
      </View>

      {/* Lista ou estado vazio */}
      {gastos.length === 0 ? (
        <View style={styles.vazio}>
          <Text style={styles.vazioIcon}>📭</Text>
          <Text style={styles.vazioTexto}>Nenhum gasto registrado ainda.</Text>
          <Text style={styles.vazioSub}>Toque no botão abaixo para adicionar!</Text>
        </View>
      ) : (
        <FlatList
          data={gastos}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.lista}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Botão Adicionar */}
      <TouchableOpacity
        style={styles.btnAdicionar}
        onPress={() => navigation.navigate('Formulario')}
        activeOpacity={0.85}
      >
        <Text style={styles.btnAdicionarTexto}>+ Adicionar Gasto</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 8,
  },
  headerTitulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  headerSubtitulo: {
    fontSize: 14,
    color: '#a0a0c0',
    marginTop: 2,
  },
  cardTotal: {
    margin: 16,
    backgroundColor: '#e94560',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  cardTotalLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cardTotalValor: {
    fontSize: 40,
    fontWeight: '900',
    color: '#ffffff',
    marginTop: 4,
  },
  cardTotalItens: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  lista: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  item: {
    backgroundColor: '#16213e',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#e94560',
  },
  itemInfo: {
    flex: 1,
  },
  itemDescricao: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  itemValor: {
    fontSize: 14,
    color: '#e94560',
    marginTop: 4,
    fontWeight: '700',
  },
  btnExcluir: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(233, 69, 96, 0.15)',
  },
  btnExcluirTexto: {
    fontSize: 18,
  },
  vazio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  vazioIcon: {
    fontSize: 56,
    marginBottom: 12,
  },
  vazioTexto: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },
  vazioSub: {
    fontSize: 14,
    color: '#a0a0c0',
    textAlign: 'center',
    marginTop: 8,
  },
  btnAdicionar: {
    backgroundColor: '#e94560',
    margin: 16,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  btnAdicionarTexto: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
