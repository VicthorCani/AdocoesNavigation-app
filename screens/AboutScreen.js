import React from "react";
import { View, Text } from "react-native";

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Abrigo de Pets Fictício
      </Text>
      <Text style={{ marginTop: 10, textAlign: "center", padding: 20 }}>
        Nosso abrigo tem como missão cuidar e encontrar um lar para cães e
        gatos abandonados. Aqui você pode adotar um novo amigo ou se cadastrar
        para ajudar!
      </Text>
    </View>
  );
}
