
import { useMemo, useState, type ChangeEvent } from "react";
import { Card, CardContent, CardTitle } from "./components/ui/card"
import type { Pokemon } from "./types/general";
import { useQuery } from "@tanstack/react-query";
import { Input } from "./components/ui/input";
import useDebounce from "./hooks/use-debounce";
import Loading from "./components/common/Loading";

function App() {
  const baseUrl = "https://pokeapi.co/api/v2/pokemon";
  const debounce = useDebounce();
  const [search, setSearch] = useState('');

  const { data, error, isPending } = useQuery({
    queryKey: ['fetchPokemon', search],
    queryFn: async () => {
      if (search) {
        const response = await fetch(`${baseUrl}/${search}`);
        const result = await response.json();
        return [{
          name: result.name,
          image: result.sprites.other["official-artwork"].front_default
        }]
      }

      const allPokemons = await fetch(`${baseUrl}`);
      const data = await allPokemons.json();
      return Promise.all(
        data.results.map(async (p: Pokemon) => {
          const resDetail = await fetch(p.url);
          const detail = await resDetail.json();
          return {
            name: detail.name,
            image: detail.sprites.other["official-artwork"].front_default,
          };
        })
      );
    }
  })

  const isError = useMemo(() => {
    return error ? true : false
  }, [error])

  function handleSearch(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const value = e.target.value;
    debounce(() => setSearch(value), 500);
  }

  return (
    <main className="p-5">
      <section className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold">Galeri Pokemon</h1>
        <Input type="search" className="w-fit" placeholder="Cari pokemon favoritmu..." onChange={handleSearch} />
      </section>

      {isError && <p className="mt-5">Something went wrong</p>}

      {isPending && <Loading />}

      <section className="mt-5 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-5">
        {data?.map((pokemon, index) => (
          <Card key={`${pokemon.name}-${index}`}>
            <CardContent>
              <img src={pokemon.image} />
              <CardTitle className="text-xl text-center">{pokemon.name}</CardTitle>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}

export default App
