import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main style={{ padding: '40px' }}>
      <Hero
        title="React Components"
        description="Reusable React components make websites easier to manage and scale."
      />

      <Hero
        title="useState Hook"
        description="React state allows dynamic interactions without direct DOM manipulation."
      />

      <Hero
        title="Next.js Architecture"
        description="Next.js supports both Server Components and Client Components."
      />
    </main>
  );
}