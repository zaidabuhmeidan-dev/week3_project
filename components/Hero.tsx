type HeroProps = {
  title: string;
  description: string;
};

export default function Hero({ title, description }: HeroProps) {
  return (
    <section
      style={{
        padding: '40px',
        textAlign: 'center',
        background: '#f4f4f4',
        margin: '20px',
        borderRadius: '10px',
      }}
    >
      <h2>{title}</h2>

      <p>{description}</p>
    </section>
  );
}