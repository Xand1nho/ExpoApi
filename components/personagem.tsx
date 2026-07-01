
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Text, View, StyleSheet, } from "react-native";

export default function Personagens({item} : any) {
  return (
    
    <Link href={`/modal/${item.id}`} style={s.link}>
        
      <View style={s.body}>
        
        <Text style={s.titulo}>{item.name}</Text>
        <Image source={{ uri: item.image }}></Image>
        <Text style={s.ki}>{item.ki}</Text>
        <Text style={s.race}>{item.race}</Text>

        <View style={s.imagecontainer}>
        <Image
            source={{ uri: item.image }}
            contentFit="cover"
            style={s.image}
          />
        </View>
      </View>
      </Link>
    
  );
}

const s = StyleSheet.create({
  titulo: {
    color: "#000000",
    fontSize: 32,
    alignSelf: "center",
    justifyContent: "center",
    fontFamily: "JetBrains Mono",
  },
  imagecontainer: {
    width: 220,
    height: 500,
  },
  image: {
    flex: 1,
    width: "100%",
  },
  body: {
    gap: 5,
    
    borderRadius: 50,
    borderColor: "#000000",
    borderWidth: 5,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  ki: {
    color: "#000000",
    fontSize: 15,
    alignSelf: "center",
    justifyContent: "center",
    fontFamily: "JetBrains Mono",
  },
  race: {
    color: "#000000",
    fontSize: 15,
    alignSelf: "center",
    justifyContent: "center",
    fontFamily: "JetBrains Mono",
  },
  link:{

  }
});
