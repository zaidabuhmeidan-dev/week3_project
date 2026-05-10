export default function Contact() {
  return (
    <main style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Contact Page</h1>

      <p>This page demonstrates Next.js navigation using reusable React components.</p>

      <form
        style={{
          maxWidth: '400px',
          margin: '30px auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          style={{
            padding: '10px',
            border: '1px solid #ccc',
          }}
        />

        <input
          type="email"
          placeholder="Your Email"
          style={{
            padding: '10px',
            border: '1px solid #ccc',
          }}
        />

        <button
          type="submit"
          style={{
            padding: '10px',
            background: 'black',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Submit
        </button>
      </form>
    </main>
  );
}