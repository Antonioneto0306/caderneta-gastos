import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Gasto, RootStackParamList } from '../../App';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Formulario'>;
  adicionarGasto: (gasto: Omit<Gasto, 'id'>) => void;
};

export default function FormularioScreen({ navigation, adicionarGasto }: Props) {
  const [descricao, setDescricao] = useState<string>('');
  const [valor, setValor] = useState<string>('');
  const [erro, setErro] = useState<string>('');

  const handleSalvar = (): void => {
    if (!descricao.trim()) {
      setErro('⚠️ A descrição não pode estar vazia.');
      return;
    }

    const valorNumerico = parseFloat(valor.replace(',', '.'));

    if (!valor || isNaN(valorNumerico) || valorNumerico <= 0) {
      setErro('⚠️ Informe um valor maior que zero.');
      return;
    }

    adicionarGasto({ descricao: descricao.trim(), valor: valorNumerico });
    navigation.goBack();
  };

  const handleChangeDescricao = (text: string): void => {
    setDescricao(text);
    if (erro) setErro('');
  };

  const handleChangeValor = (text: string): void => {
    setValor(text);
    if (erro) setErro('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.btnVoltar}>
              <Text style={styles.btnVoltarTexto}>← Voltar</Text>
            </TouchableOpacity>
            <Text style={styles.titulo}>Novo Gasto</Text>
            <Text style={styles.subtitulo}>Preencha os dados abaixo</Text>
          </View>

          {/* Card do Formulário */}
          <View style={styles.card}>

            {/* Campo Descrição */}
            <View style={styles.campo}>
              <Text style={styles.label}>📝 Descrição</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Almoço, Uber, Mercado..."
                placeholderTextColor="#5a5a7a"
                value={descricao}
                onChangeText={handleChangeDescricao}
                maxLength={60}
                returnKeyType="next"
              />
            </View>

            {/* Campo Valor */}
            <View style={styles.campo}>
              <Text style={styles.label}>💰 Valor (R$)</Text>
              <TextInput
                style={styles.input}
                placeholder="0,00"
                placeholderTextColor="#5a5a7a"
                value={valor}
                onChangeText={handleChangeValor}
                keyboardType="decimal-pad"
                returnKeyType="done"
              />
            </View>

            {/* Mensagem de Erro */}
            {erro ? (
              <View style={styles.erroContainer}>
                <Text style={styles.erroTexto}>{erro}</Text>
              </View>
            ) : null}

            {/* Botão Salvar */}
            <TouchableOpacity
              style={styles.btnSalvar}
              onPress={handleSalvar}
              activeOpacity={0.85}
            >
              <Text style={styles.btnSalvarTexto}>Salvar Gasto</Text>
            </TouchableOpacity>

          </View>

          {/* Dica */}
          <Text style={styles.dica}>
            💡 Use vírgula ou ponto para centavos. Ex: 12,50
          </Text>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  btnVoltar: {
    marginBottom: 16,
  },
  btnVoltarTexto: {
    color: '#e94560',
    fontSize: 15,
    fontWeight: '700',
  },
  titulo: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
  },
  subtitulo: {
    fontSize: 14,
    color: '#a0a0c0',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#16213e',
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  campo: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#a0a0c0',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  erroContainer: {
    backgroundColor: 'rgba(233, 69, 96, 0.15)',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#e94560',
  },
  erroTexto: {
    color: '#e94560',
    fontSize: 14,
    fontWeight: '600',
  },
  btnSalvar: {
    backgroundColor: '#e94560',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  btnSalvarTexto: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  dica: {
    textAlign: 'center',
    color: '#5a5a7a',
    fontSize: 12,
    marginTop: 20,
    paddingHorizontal: 32,
  },
});
