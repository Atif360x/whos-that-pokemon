import Image from "next/image";

export default function DevPage() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-white px-6 text-center text-neutral-900">
			<section className="max-w-lg">
				<Image
					src="/snor.jpg"
					alt="Snor"
					width={160}
					height={160}
					priority
					className="mx-auto mb-8 h-40 w-40 rounded-full object-cover"
				/>
				<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
					This dev is so lazy, they haven’t made their portfolio yet.
				</h1>
				<p className="mt-3 text-neutral-500">
					You can explore their social media instead.
				</p>
				<nav className="mt-8 flex justify-center gap-3" aria-label="Social media">
					<a
						href="https://github.com/Atif360x"
						target="_blank"
						rel="noreferrer"
						className="rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
					>
						GitHub
					</a>
					<a
						href="https://www.instagram.com/lowkeynotsoatifanymore/?hl=en"
						target="_blank"
						rel="noreferrer"
						className="rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-medium transition hover:bg-neutral-100"
					>
						Instagram
					</a>
				</nav>
			</section>
		</main>
	);
}