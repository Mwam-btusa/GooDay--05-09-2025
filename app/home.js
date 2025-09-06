import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await AsyncStorage.clear();
            router.replace('/(auth)/start'); // Redireciona para a tela inicial
        } catch (error) {
            console.error('Erro ao fazer logout:', error);
        }
    };

    return (
        <View style={styles.container}>
            {/* Imagem "Viva Bem" */}
            <Image 
                source={require('../assets/viva_bem_HomeScreen.png')}
                style={styles.image}
                resizeMode="contain"
            />
            <Text style={styles.title}>Viva Bem</Text>
            <Text style={styles.subtitle}>Sua jornada por uma vida melhor começa agora.</Text>
            
            <Pressable style={styles.button} onPress={() => { /* Navegar para outras telas do app */ }}>
                <Text style={styles.buttonText}>Começar</Text>
            </Pressable>

            <Button title="Logout" onPress={handleLogout} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    image: {
        width: '100%',
        height: 300,
        marginBottom: 30,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#4CAF50', // Exemplo de cor verde
    },
    subtitle: {
        fontSize: 18,
        textAlign: 'center',
        color: '#666',
        marginBottom: 40,
    },
    button: {
        backgroundColor: '#4CAF50',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});