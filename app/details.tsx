import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

interface Pokemon {
  name: string;
  image: string;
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
  fire: "#F08030",
  water: "#6890F0",
  grass: "#78C850",
  electric: "#F8D030",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A890F0",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dark: "#705848",
  dragon: "#7038F8",
  steel: "#B8B8D0",
  fairy: "#EE99AC",
  normal: "#A8A878",
};

export default function Details() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const params = useLocalSearchParams();

  console.log(params);

  useEffect(() => {
    fetchPokemonDetails(params.name as string);
  }, [params.name]);

  async function fetchPokemonDetails(name: string) {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await response.json();

      //   console.log(data);
      setPokemon(data.results);
    } catch (error) {
      console.error("Error fetching Pokémon details:", error);
    }
  }
  return (
    <ScrollView contentContainerStyle={{ gap: 16, padding: 16 }}>
      <Text>Details Page for {params.name}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
