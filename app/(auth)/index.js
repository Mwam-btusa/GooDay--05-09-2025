import { useAssets } from 'expo-asset';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function StartScreen() {
    const router = useRouter();
    const [assets] = useAssets([require('../../assets/otimo_dia_StartScreen.png')]);

    return (
        <View style={styles.container}>
            {/* Se você tiver a imagem, substitua o caminho abaixo */}
            {/* <Image 
                source={require('../../assets/otimo_dia_StartScreen.png')} // Caminho para sua imagem
                style={styles.image}
                resizeMode="contain"
            /> */}
            <Text style={styles.title}>Ótimo dia!</Text>
            <Text style={styles.subtitle}>Como deseja acessar?</Text>

            <Pressable 
                style={styles.buttonGoogle}
                onPress={() => { /* Lógica de login com Google aqui */ }}
            >
                <Image 
                    source={require('../../assets/google_icon.png')} // Ícone do Google
                    style={styles.googleIcon}
                />
                <Text style={styles.buttonText}>Entrar com Google</Text>
            </Pressable>

            <Pressable 
                style={styles.buttonOther}
                onPress={() => router.push('/(auth)/login')}
            >
                <Text style={styles.buttonTextOther}>Outras opções</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
    },
    image: {
        width: '100%',
        height: 300,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#333',
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 40,
    },
    buttonGoogle: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4285F4',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 8,
        width: '90%',
        marginBottom: 15,
    },
    googleIcon: {
        width: 24,
        height: 24,
        marginRight: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonOther: {
        borderWidth: 1,
        borderColor: '#ccc',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 8,
        width: '90%',
    },
    buttonTextOther: {
        color: '#333',
        fontSize: 16,
        textAlign: 'center',
    },
});