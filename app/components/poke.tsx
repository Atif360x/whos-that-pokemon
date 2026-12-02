"use client";

import { useState } from "react";

const MAX_POKEMON_ID = 1025;

type Pokemon = {
  name: string;
  sprites: { back_shiny: string | null };
};

// "Mr. Mime" -> "mrmime", so "mr-mime" from the API still matches
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export default function Poke() {
  const [pokeMon, setPokeMon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  const getPokemon = async () => {
    setLoading(true);
    try {
      let data: Pokemon;
      // keep fetching until we get one that actually has a back_shiny sprite
      do {
        const id = Math.floor(Math.random() * MAX_POKEMON_ID) + 1;
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!res.ok) throw new Error("Failed to fetch Pokémon");
        data = await res.json();
      } while (!data.sprites.back_shiny);

      setPokeMon(data);
      setGuess("");
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong, try the Poké Ball again");
    } finally {
      setLoading(false);
    }
  };

  const handleGuess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pokeMon || !guess.trim()) return;

    if (normalize(guess) === normalize(pokeMon.name)) {
      setScore((s) => s + 1);
      setMessage(`Correct! It was ${pokeMon.name}`);
      await getPokemon(); // next pokemon
    } else {
      setScore((s) => s - 1);
      setMessage("Wrong, try again");
      setGuess(""); // same pokemon, try again
    }
  };

  return (
    <div className="bg-blue-500 h-screen w-full flex flex-col justify-center items-center gap-4">
      <div className="text-2xl font-bold text-white">Score: {score}</div>

        <section className="w-full border px-25">
            <img src="/whosthatpokemon.png" alt="who's that pokemon" />
        </section>
      <section className="w-full max-w-md h-auto border flex justify-center items-center">
        {pokeMon?.sprites.back_shiny ? (
          <img
            src={pokeMon.sprites.back_shiny}
            alt="Mystery Pokémon"
            className="brightness-0 h-full w-full object-cover"
          />
        ) : (
          <div className="p-10 text-white">
            Start the game by pressing the Poké Ball
          </div>
        )}
      </section>

      {message && <p className="text-white">{message}</p>}

    <section className="fixed bottom-0 mb-8 bg-black/15 backdrop-blur-md shadow-lg border border-white/50 rounded-4xl p-5 w-[95vw] flex flex-col gap-2 items-center">
    <button
        onClick={getPokemon}
        disabled={loading}
        className="mb-5 w-[20vw] max-w-32 disabled:opacity-50"
      >
        <img src="/pokeball.svg" alt="Poké Ball" />
      </button>
      <form onSubmit={handleGuess} className="flex gap-2">
        <input
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Who's that Pokémon?"
          disabled={!pokeMon || loading}
          className="border border-white/60 bg-black/15 px-2 py-3 rounded-full"
        />
        <button
          type="submit"
          disabled={!pokeMon || loading}
          className="border border-white/60 bg-black/15 px-2 py-3 rounded-full"
        >
          Guess
        </button>
      </form>
      </section>
    </div>
  );
}