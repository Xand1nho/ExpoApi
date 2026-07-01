import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View, ImageBackground } from "react-native";

export default function Inicial() {
  function nextPage() {
    router.push("/list")
  }

  return (

    <ImageBackground style={s.ImageBackground} source={require('@/assets/Background.gif')}  resizeMode="cover" >
      <View style={s.WrapInicial}>
        <Text style={s.Titulo}>Consumindo API do Dragon Ball</Text>
      </View>


      <View style={s.WrapInicial}>
        <Image style={s.img} source={require('@/assets/Logo.png')} alt="Logo" />

      </View>

      <View style={s.WrapInicial}>
        <TouchableOpacity style={s.btn} onPress={nextPage}>
          <Text style={s.btnText}>Visitar Personagens</Text>
        </TouchableOpacity>
      </View>

      

    </ImageBackground>
  );

}

const s = StyleSheet.create({
  WrapInicial: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
    justifyContent: "center",
    padding: 0
  },
  Titulo: {
    fontSize: 22,
    fontWeight: "bold",
    alignSelf: "center",
    textShadowColor: '#e37e0abf',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 20,
    color: 'rgb(0, 0, 0)',
  },
  img: {
    width: '70%',
    height: 280,
  },
  btn: {
    backgroundColor: '#BDB76B',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 999,
    shadowColor: "#00ffff",
    shadowOffset: {
      width: 1,
      height: 2,
    },
    shadowOpacity: 0.99,
    shadowRadius: 13.94,
    elevation: 5,
  },
  btnText: {
    fontSize: 29,
    textShadowColor: '#ff0000bf',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 4,
  },
  ImageBackground: {
    flex: 1, 
    width: '100%',
    height: '100%',
  },
  
});