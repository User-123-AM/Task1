import Image from "next/image";

export default function Home() {
  return (
    <section className="page">
      <p className="eyebrow"></p>
      <h1>Home</h1>
      <p className="description"></p>

      <div className="card">
        <h2>Welcome!</h2>
        <p>Welcome to the app.</p>

        <h2>Local Image – Tux</h2>
        <Image
          src="/tux.png"
          width={200}
          height={200}
          alt="Tux penguin"
        />

        <h2>Cloudinary Image – GNU</h2>
        <Image
          src="https://res.cloudinary.com/d9827jo3/image/upload/v1795041187/gnu.png"
          width={200}
          height={200}
          alt="GNU bull"
        />
      </div>
    </section>
  );
}
