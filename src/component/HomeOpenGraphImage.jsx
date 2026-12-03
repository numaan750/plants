export default function HomeOpenGraphImage({ copy }) {
  return (
    <div
      style={{
        alignItems: "center",
        background:
          "linear-gradient(135deg, #122b1c 0%, #355500 52%, #88bb00 100%)",
        color: "white",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          background: "rgba(221, 238, 195, 0.16)",
          border: "2px solid rgba(221, 238, 195, 0.22)",
          borderRadius: 999,
          height: 540,
          position: "absolute",
          right: -90,
          top: -160,
          width: 540,
        }}
      />
      <div
        style={{
          background: "rgba(255, 255, 255, 0.08)",
          borderRadius: 999,
          bottom: -230,
          height: 520,
          left: -160,
          position: "absolute",
          width: 520,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: 980,
          padding: "64px 72px",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            display: "flex",
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 7,
          }}
        >
          <span
            style={{
              alignItems: "center",
              background: "#ddeec3",
              borderRadius: 999,
              color: "#355500",
              display: "flex",
              fontSize: 28,
              height: 54,
              justifyContent: "center",
              marginRight: 18,
              width: 54,
            }}
          >
            L
          </span>
          LEAFIO
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: -3,
            lineHeight: 1.02,
            marginTop: 54,
          }}
        >
          {copy.title}
        </div>
        <div
          style={{
            color: "#edf5df",
            display: "flex",
            fontSize: 38,
            fontWeight: 500,
            lineHeight: 1.2,
            marginTop: 24,
          }}
        >
          {copy.tagline}
        </div>
        <div
          style={{
            color: "#ddeec3",
            display: "flex",
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: 2,
            marginTop: 62,
            textTransform: "uppercase",
          }}
        >
          {copy.promise}
        </div>
      </div>
    </div>
  );
}
