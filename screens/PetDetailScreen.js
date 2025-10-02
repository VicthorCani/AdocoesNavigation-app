import React from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  Image, 
  TouchableOpacity,
  Share,
  Alert 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PetDetailScreen({ route, navigation }) {
  const { pet } = route.params;

  // Função para simular uma imagem baseada no tipo do pet
  const getPetImage = (tipo) => {
    const images = {
      cachorro: "🐕",
      gato: "🐈",
      pássaro: "🐦",
      peixe: "🐠",
      hamster: "🐹",
      coelho: "🐇"
    };
    return images[tipo?.toLowerCase()] || "🐾";
  };

  const getPetColor = (tipo) => {
    const colors = {
      cachorro: "#FF9A76",
      gato: "#A66CFF",
      pássaro: "#9CEC5B",
      peixe: "#40A2E3",
      hamster: "#D989B5",
      coelho: "#FFD966"
    };
    return colors[tipo?.toLowerCase()] || "#4A90E2";
  };

  const handleSharePet = async () => {
    try {
      await Share.share({
        message: `Olha que fofo! ${pet.nome} é um ${pet.tipo} disponível para adoção. Venha conhecer! 🐾`,
        title: `Conheça ${pet.nome}`
      });
    } catch (error) {
      Alert.alert("Erro", "Não foi possível compartilhar");
    }
  };

  const handleAdoptPress = () => {
    Alert.alert(
      "Adotar " + pet.nome,
      "Deseja iniciar o processo de adoção para " + pet.nome + "?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sim, adotar!", 
          onPress: () => navigation.navigate("Form", { pet })
        }
      ]
    );
  };

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: "#f8f9fa" }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header com imagem */}
      <View style={styles.header}>
        <View style={[styles.petImageContainer, { backgroundColor: getPetColor(pet.tipo) }]}>
          <Text style={styles.petEmoji}>{getPetImage(pet.tipo)}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.shareButton}
          onPress={handleSharePet}
        >
          <Ionicons name="share-social" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Conteúdo principal */}
      <View style={styles.content}>
        {/* Nome e tipo */}
        <View style={styles.titleSection}>
          <Text style={styles.petName}>{pet.nome}</Text>
          <View style={[styles.typeBadge, { backgroundColor: getPetColor(pet.tipo) }]}>
            <Text style={styles.typeText}>{pet.tipo}</Text>
          </View>
        </View>

        {/* Informações básicas */}
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Informações</Text>
          
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Ionicons name="paw" size={20} color={getPetColor(pet.tipo)} />
              <Text style={styles.infoLabel}>Espécie</Text>
              <Text style={styles.infoValue}>{pet.tipo}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Ionicons name="calendar" size={20} color={getPetColor(pet.tipo)} />
              <Text style={styles.infoLabel}>Idade</Text>
              <Text style={styles.infoValue}>{pet.idade || "Não informada"}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Ionicons name="male-female" size={20} color={getPetColor(pet.tipo)} />
              <Text style={styles.infoLabel}>Sexo</Text>
              <Text style={styles.infoValue}>{pet.sexo || "Não informado"}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Ionicons name="scale" size={20} color={getPetColor(pet.tipo)} />
              <Text style={styles.infoLabel}>Porte</Text>
              <Text style={styles.infoValue}>{pet.porte || "Não informado"}</Text>
            </View>
          </View>
        </View>

        {/* Sobre o pet */}
        <View style={styles.aboutCard}>
          <Text style={styles.cardTitle}>Sobre {pet.nome}</Text>
          <Text style={styles.aboutText}>
            {pet.descricao || `${pet.nome} é um ${pet.tipo} muito especial aguardando por um lar cheio de amor e carinho. Com personalidade única e muito amor para dar, ele promete trazer muita alegria para sua família.`}
          </Text>
        </View>

        {/* Características */}
        {pet.caracteristicas && (
          <View style={styles.featuresCard}>
            <Text style={styles.cardTitle}>Características</Text>
            <View style={styles.featuresList}>
              {pet.caracteristicas.map((caracteristica, index) => (
                <View key={index} style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                  <Text style={styles.featureText}>{caracteristica}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Botão de adoção */}
        <TouchableOpacity 
          style={[styles.adoptButton, { backgroundColor: getPetColor(pet.tipo) }]}
          onPress={handleAdoptPress}
        >
          <Ionicons name="heart" size={24} color="#FFF" />
          <Text style={styles.adoptButtonText}>Quero Adotar {pet.nome}</Text>
        </TouchableOpacity>

        {/* Informações de contato */}
        <View style={styles.contactCard}>
          <Text style={styles.cardTitle}>Interessado em adotar?</Text>
          <Text style={styles.contactText}>
            Entre em contato conosco para agendar uma visita e conhecer {pet.nome} pessoalmente.
          </Text>
          
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Ionicons name="call" size={16} color="#666" />
              <Text style={styles.contactDetail}>(11) 99999-9999</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="mail" size={16} color="#666" />
              <Text style={styles.contactDetail}>adocao@petlove.com</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = {
  header: {
    height: 280,
    backgroundColor: "#4A90E2",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  petImageContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  petEmoji: {
    fontSize: 80,
  },
  shareButton: {
    position: "absolute",
    top: 50,
    right: 25,
    backgroundColor: "rgba(255,255,255,0.2)",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    backdropFilter: "blur(10px)",
  },
  content: {
    padding: 24,
    marginTop: -30,
  },
  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  petName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2c3e50",
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 12,
  },
  typeText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },
  infoCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 16,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  infoItem: {
    width: "48%",
    alignItems: "center",
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
    textAlign: "center",
  },
  aboutCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  aboutText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
    textAlign: "justify",
  },
  featuresCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  featuresList: {
    marginTop: 8,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  featureText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#555",
  },
  adoptButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    gap: 8,
  },
  adoptButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  contactCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  contactText: {
    fontSize: 16,
    lineHeight: 22,
    color: "#555",
    marginBottom: 16,
  },
  contactInfo: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  contactDetail: {
    marginLeft: 8,
    fontSize: 14,
    color: "#666",
  },
};