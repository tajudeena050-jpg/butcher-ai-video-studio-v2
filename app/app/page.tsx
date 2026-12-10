export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080808",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1 style={{ color: "#ff2020", fontSize: "38px" }}>
        BUTCHER AI VIDEO STUDIO
      </h1>

      <p>AI-powered video editing starts here.</p>

      <textarea
        placeholder="Describe how you want your video edited..."
        style={{
          width: "100%",
          maxWidth: "600px",
          height: "120px",
          padding: "15px",
          background: "#181818",
          color: "white",
          border: "1px solid red",
          borderRadius: "12px"
        }}
      />

      <p style={{ color: "#888" }}>
        Upload and AI editing features are coming next.
      </p>
    </main>
  );
}
