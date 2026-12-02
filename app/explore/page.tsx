"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Pokemon = {
	name: string;
	url: string;
};

const PAGE_SIZE = 24;
const POKE_API = "https://pokeapi.co/api/v2/pokemon?limit=2000";

function pokemonId(url: string) {
	return url.match(/\/(\d+)\/?$/)?.[1] ?? "0";
}

function formatName(name: string) {
	return name
		.split("-")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(" ");
}

const glass = "border border-white/80 bg-white/50 backdrop-blur-xl shadow-[0_4px_24px_rgba(15,23,42,0.06)]";

export default function ExplorePage() {
	const [pokemon, setPokemon] = useState<Pokemon[]>([]);
	const [query, setQuery] = useState("");
	const [page, setPage] = useState(1);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const controller = new AbortController();

		fetch(POKE_API, { signal: controller.signal })
			.then((response) => {
				if (!response.ok) throw new Error("Could not load Pokémon.");
				return response.json();
			})
			.then((data: { results: Pokemon[] }) => setPokemon(data.results))
			.catch((err: Error) => {
				if (err.name !== "AbortError") setError("We couldn't load the Pokédex. Please try again.");
			})
			.finally(() => setLoading(false));

		return () => controller.abort();
	}, []);

	const filteredPokemon = useMemo(() => {
		const normalizedQuery = query.trim().toLowerCase();
		if (!normalizedQuery) return pokemon;
		return pokemon.filter((item) => item.name.includes(normalizedQuery));
	}, [pokemon, query]);

	const pageCount = Math.max(1, Math.ceil(filteredPokemon.length / PAGE_SIZE));
	const visiblePokemon = filteredPokemon.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

	function updateQuery(value: string) {
		setQuery(value);
		setPage(1);
	}

	return (
		<main className="min-h-screen bg-slate-100 text-slate-800">
			{/* soft flat shapes so the glass has something to blur — no gradients */}
			<div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
				<div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-slate-200/80 blur-3xl" />
				<div className="absolute -right-24 top-1/2 h-80 w-80 rounded-full bg-slate-200/80 blur-3xl" />
			</div>

			<div className="relative mx-auto max-w-6xl px-5 pb-28 pt-6 sm:px-8">
				<header className="mb-8">
					<Link href="/" className="text-lg font-semibold tracking-tight text-slate-800" aria-label="Pokéscape home">
						Pokéscape
					</Link>
				</header>

				<section aria-label="Pokémon collection">
					{error ? (
						<div role="alert" className={`rounded-2xl p-10 text-center text-sm text-rose-600 ${glass}`}>
							{error}
						</div>
					) : loading ? (
						<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
							{Array.from({ length: 8 }).map((_, index) => (
								<div key={index} className={`h-52 animate-pulse rounded-2xl ${glass}`} />
							))}
						</div>
					) : visiblePokemon.length ? (
						<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
							{visiblePokemon.map((item) => {
								const id = pokemonId(item.url);
								const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
								return (
									<article
										key={item.name}
										className={`rounded-2xl p-4 transition duration-200 hover:bg-white/80 ${glass}`}
									>
										<div className="flex justify-end">
											<span className="text-xs text-slate-400">#{id.padStart(3, "0")}</span>
										</div>
										<div className="grid aspect-square max-h-40 place-items-center">
											{/* eslint-disable-next-line @next/next/no-img-element */}
											<img
												src={image}
												alt={formatName(item.name)}
												loading="lazy"
												className="h-4/5 w-4/5 object-contain"
											/>
										</div>
										<h3 className="mt-2 truncate text-center text-sm font-medium text-slate-700 sm:text-base">
											{formatName(item.name)}
										</h3>
									</article>
								);
							})}
						</div>
					) : (
						<div className={`rounded-2xl px-6 py-14 text-center ${glass}`}>
							<h3 className="text-base font-medium text-slate-700">No Pokémon found</h3>
							<p className="mt-1 text-sm text-slate-500">Try a different name.</p>
						</div>
					)}

					{!loading && !error && filteredPokemon.length > PAGE_SIZE && (
						<nav className="mt-8 flex items-center justify-center gap-4" aria-label="Pagination">
							<button
								onClick={() => setPage((current) => Math.max(1, current - 1))}
								disabled={page === 1}
								className={`rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-slate-400 disabled:cursor-not-allowed disabled:opacity-40 ${glass}`}
							>
								Previous
							</button>
							<span className="text-sm text-slate-500">
								{page} / {pageCount}
							</span>
							<button
								onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
								disabled={page === pageCount}
								className={`rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-slate-400 disabled:cursor-not-allowed disabled:opacity-40 ${glass}`}
							>
								Next
							</button>
						</nav>
					)}
				</section>

				<footer className="pb-4 pt-10 text-center text-xs text-slate-400">
					Pokémon data and artwork provided by PokéAPI
				</footer>
			</div>

			<div className="fixed inset-x-0 bottom-0 z-20 flex justify-center px-5 py-8 pb-5">
				<input
					value={query}
					onChange={(event) => updateQuery(event.target.value)}
					placeholder="Search Pokémon"
					className="w-full max-w-md rounded-full py-8 border border-white/60 bg-black/15 px-5 text-sm text-slate-800 outline-none backdrop-blur-xl placeholder:text-slate-600"
					aria-label="Search Pokémon by name"
				/>
			</div>
		</main>
	);
}