import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ResultGetPokemonDetail, ResultGetPokemons } from "./types";

export const pokemonApi = createApi({
  reducerPath: "pokemonApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2" }),
  endpoints: (build) => ({
    getPokemons: build.query<ResultGetPokemons, string | null>({
      query: (nextUrl) => (nextUrl ? nextUrl : `pokemon?offset=0&limit=300`),
    }),

    getPokemonDetail: build.query<ResultGetPokemonDetail, string>({
      query: (url) => url,
    }),
  }),
});

export const {
  useLazyGetPokemonsQuery,
  useLazyGetPokemonDetailQuery,
  useGetPokemonDetailQuery,
} = pokemonApi;
