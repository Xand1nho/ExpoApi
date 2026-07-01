import Personagens from "@/components/personagem";
import { Image, ImageBackground } from "expo-image";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function List() {
    const [personagens, setPersonagens] = useState([] as any);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const voltar = () => {
     router.push("/");
    };


    const fetchCharacters = async () => {
        try {
            const response = await fetch("https://dragonball-api.com/api/characters?page=" + page)
            const data = await response.json();
            
            setPersonagens((prev: any) => [...(prev || []), ...data.items]);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (page > 0 && page < 7) {
            
            fetchCharacters();
        }

    }, [page]);

    
    return ( 
    <ImageBackground style={s.ImageBackground} source={require('@/assets/GokuAura.gif')}>
        
        <View style={s.screen}>

            <Text style={s.titulo}> Lista de Personagens</Text>
            <TextInput style={s.input} placeholder="Digite o valor" keyboardType="numeric" value={page.toString()} onChangeText={(value) => setPage(+value)} />
                    <TouchableOpacity onPress={voltar}>
                                    <Text>  </Text>
                                </TouchableOpacity>   
            {
                loading ?
                    <View style={s.wrapImage}>
                        <Image style={s.loading} source={require("@/assets/Loading.gif")} />
                    </View>
                    :

                    
                    <FlatList data={personagens}
                        renderItem={({ item }: any) => {
                            return (
                                <Personagens item={item} ></Personagens>

                                
                            )
                         
                        }
                        
                        }
                        onEndReached={ () => setPage((prev) => prev + 1)}
                        onEndReachedThreshold={0.5}
                    />
            }
        </View>
    </ImageBackground>
    )
}
const s = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: "center",
    },
    wrapimage: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    loading: {
        width: 100,
        height: 100,
    },
    titulo: {
        backgroundColor: "#ececec",
        fontSize: 32,
        alignSelf: "center",
        justifyContent: "center",
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 6,
    },
    wrapImage: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    input: {
        borderColor: "black",
        borderWidth: 1,
        padding: 10,
        marginVertical: 30,
        display: "flex",
    },
    ImageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
    
});