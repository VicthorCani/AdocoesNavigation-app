import React, { useEffect, useState } from "react"; 
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  RefreshControl,
  Alert,
  Animated
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

export default function PetListScreen({ navigation }) {
  const [pets, setPets] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  // Função para carregar os pets do AsyncStorage
  const carregarPets = async () => {
    try {
      const data = await AsyncStorage.getItem("cadastros");
      const cadastros = data ? JSON.parse(data) : [];
      setPets(cadastros);
      
      // Animação de entrada
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      console.log("Erro ao carregar pets:", error);
      Alert.alert("Erro", "Não foi possível carregar a lista de pets");
    }
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await carregarPets();
    setRefreshing(false);
  }, []);

  // Atualiza a lista sempre que a tela é focada
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      carregarPets();
    });

    return unsubscribe;
  }, [navigation]);

  const handleDeletePet = (petId, petNome) => {
    Alert.alert(
      "Remover Cadastro",
      `Deseja remover o cadastro de ${petNome}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Remover", 
          style: "destructive",
          onPress: () => deletarPet(petId)
        }
      ]
    );
  };

  const deletarPet = async (petId) => {
    try {
      const novosPets = pets.filter(pet => pet.id !== petId);
      await AsyncStorage.setItem("cadastros", JSON.stringify(novosPets));
      setPets(novosPets);
      Alert.alert("Sucesso", "Cadastro removido com sucesso!");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível remover o cadastro");
    }
  };

  const getPetIcon = (tipo) => {
    const icons = {
      cachorro: "paw",
      gato: "paw",
      pássaro: "logo-octocat",
      peixe: "fish",
      hamster: "ellipse",
      coelho: "ellipse"
    };
    return icons[tipo?.toLowerCase()] || "paw";
  };

  const getPetColor = (index) => {
    const colors = ["#FF9A76", "#A66CFF", "#9CEC5B", "#40A2E3", "#D989B5", "#FFD966"];
    return colors[index % colors.length];
  };

  const renderPetCard = ({ item, index }) => (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [50, 0]
    })}] }}>
      <TouchableOpacity
        style={styles.petCard}
        onPress={() => navigation.navigate("Detalhes do Pet", { pet: item })}
        activeOpacity={0.7}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.petIcon, { backgroundColor: getPetColor(index) }]}>
            <Ionicons name={getPetIcon(item.tipo)} size={20} color="#FFF" />
          </View>
          <View style={styles.petInfo}>
            <Text style={styles.petName}>{item.nome}</Text>
            <Text style={styles.petType}>{item.tipo || "Animal"}</Text>
          </View>
          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={() => handleDeletePet(item.id, item.nome)}
          >
            <Ionicons name="trash-outline" size={20} color="#e74c3c" />
          </TouchableOpacity>
        </View>

        <View style={styles.cardContent}>
          <View style={styles.contactInfo}>
            <Ionicons name="call" size={16} color="#666" />
            <Text style={styles.telefone}>{item.telefone}</Text>
          </View>
          
          {item.dataCadastro && (
            <View style={styles.dateInfo}>
              <Ionicons name="calendar" size={14} color="#999" />
              <Text style={styles.dateText}>
                {new Date(item.dataCadastro).toLocaleDateString('pt-BR')}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.statusBadge}>
            <Ionicons name="time" size={12} color="#f39c12" />
            <Text style={styles.statusText}>Aguardando adoção</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#bdc3c7" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Pets para Adoção</Text>
        <Text style={styles.subtitle}>
          {pets.length} {pets.length === 1 ? 'pet cadastrado' : 'pets cadastrados'}
        </Text>
      </View>

      {/* Lista de Pets */}
      {pets.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="paw" size={80} color="#bdc3c7" />
          <Text style={styles.emptyTitle}>Nenhum pet cadastrado</Text>
          <Text style={styles.emptyText}>
            Quando você cadastrar pets para adoção, eles aparecerão aqui.
          </Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation.navigate("Form")}
          >
            <Ionicons name="add" size={20} color="#FFF" />
            <Text style={styles.addButtonText}>Cadastrar Primeiro Pet</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => item.id}
          renderItem={renderPetCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#4A90E2"]}
              tintColor="#4A90E2"
            />
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}

      {/* FAB para adicionar novo pet */}
      {pets.length > 0 && (
        <TouchableOpacity 
          style={styles.fab}
          onPress={() => navigation.navigate("Form")}
        >
          <Ionicons name="add" size={24} color="#FFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: "#4A90E2",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
  },
  listContent: {
    padding: 16,
  },
  petCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  petIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  petInfo: {
    flex: 1,
  },
  petName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 4,
  },
  petType: {
    fontSize: 14,
    color: "#7f8c8d",
    textTransform: "capitalize",
  },
  deleteButton: {
    padding: 8,
  },
  cardContent: {
    marginBottom: 16,
  },
  contactInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  telefone: {
    marginLeft: 8,
    fontSize: 16,
    color: "#2c3e50",
    fontWeight: "500",
  },
  dateInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    marginLeft: 6,
    fontSize: 12,
    color: "#999",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9E6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    color: "#f39c12",
    fontWeight: "500",
  },
  separator: {
    height: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    marginTop: 20,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: "#7f8c8d",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 30,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4A90E2",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: "#4A90E2",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
};