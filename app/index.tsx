import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Pokemon {
  name: string;
  image: string;
  id: number;
  imageBack: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

const colorByType: { [key: string]: string } = {
  normal: "#DDCBD0",
  fighting: "#FCC1B0",
  flying: "#B2D2E8",
  poison: "#CFB7ED",
  ground: "#F4D1A6",
  rock: "#C5AEA8",
  bug: "#C1E0C8",
  ghost: "#D7C2D7",
  steel: "#C2D4CE",
  fire: "#EDC2C4",
  water: "#CBD5ED",
  grass: "#C0D4C8",
  electric: "#E2E2A0",
  psychic: "#DDC0CF",
  ice: "#C1E7E8",
  dragon: "#CADCDF",
  dark: "#C6C5E3",
  fairy: "#E4C0CF",
};

export default function Index() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [search, setSearch] = useState<string>("");

  // for debug only for formatting
  // console.log(JSON.stringify(pokemon[0], null, 2));

  useEffect(() => {
    //fetch pokemon
    fetchPokemon();
  }, []);

  async function fetchPokemon() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=70"
      );

      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any, index: number) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            id: index + 1,
            image: details.sprites.other["official-artwork"].front_default,
            imageBack: details.sprites.back_shiny,
            types: details.types,
          };
        })
      );

      // for debug
      // console.log(detailedPokemons);
      // console.log(data);

      setPokemon(detailedPokemons);
    } catch (error) {
      console.log(error);
    }
  }

  const filteredPokemon = pokemon.filter((p, index) => {
    const searchLower = search.toLowerCase();
    const idString = (index + 1).toString(); // e.g. "1"
    const paddedId = idString.padStart(3, "0"); // e.g. "001"

    return (
      p.name.toLowerCase().includes(searchLower) ||
      idString.includes(searchLower) ||
      paddedId.includes(searchLower)
    );
  });

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F7F7F7", // Change this hex code to your desired color
      }}
      contentContainerStyle={{
        gap: 16,
        padding: 16,

        backgroundColor: "#F7F7F7",
      }}
    >
      {/* The Header */}
      <View style={{ width: "100%", marginBottom: 16, marginTop: 50, gap: 5 }}>
        <Text style={styles.title}>Pokédex</Text>
        <Text style={styles.desc}>
          Search for a Pokémon by name or using its{" "}
        </Text>
        <Text style={styles.desc}>National Pokedex number </Text>
      </View>

      <View style={styles.searchSection}>
        {/* The Search Input */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#8E9AA7" />
          <TextInput
            placeholder="Name or number"
            placeholderTextColor="#8E9AA7"
            style={styles.input}
            value={search}
            onChangeText={(text) => setSearch(text)}
          />
        </View>

        {/* The Filter Button */}
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* The Pokemon List */}
      <View style={styles.gridContainer}>
        {filteredPokemon.map((pokemon: Pokemon) => (
          <Link
            key={pokemon.name}
            href={{ pathname: "/details", params: { name: pokemon.name } }}
            style={{
              backgroundColor:
                colorByType[pokemon.types[0].type.name] + "80" || "#fff",
              padding: 20,
              borderRadius: 20,
              width: "47%",
            }}
          >
            <View
              style={{
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                width: "100%",
              }}
            >
              <View>
                <Image
                  source={{ uri: pokemon.image }}
                  style={{ width: 175, height: 150 }}
                />
              </View>
              <Text style={styles.name}>{pokemon.name}</Text>
              {/* <Text style={styles.type}>{pokemon.types[0].type.name}</Text> */}
              <Text style={styles.type}>
                {" "}
                {String(pokemon.id).padStart(3, "0")}
              </Text>
            </View>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#243653",
  },
  desc: {
    fontSize: 16,
    color: "#8E9AA7",
  },

  searchSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 30,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F4F8",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,

    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#243653", // Dark text color when typing
  },
  filterButton: {
    width: 50,
    height: 50,
    backgroundColor: "#5D5F7E", // The dark purple/slate color
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#243653",
  },

  type: {
    fontSize: 20,
    fontWeight: "condensedBold",
    color: "#8E9AA7",
    textAlign: "center",
  },
  card: {
    padding: 20,
    borderRadius: 20,
  },
});
