export default function PostCard({ post, onLike, isLiking }) {
  return (
    <div
      style={{
        background: "white",
        marginBottom: "15px",
        padding: "15px",
        borderRadius: "8px",
        boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
      }}
    >
      <h2>{post.title}</h2>

      <p>
        <b>Author:</b> {post.author}
      </p>

      <p>{post.description}</p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "12px",
        }}
      >
        <span style={{ fontWeight: 600 }}>❤️ {post.likes}</span>
        <button
          onClick={() => onLike(post)}
          disabled={isLiking}
          style={{
            padding: "8px 12px",
            borderRadius: "999px",
            border: "1px solid #007bff",
            background: isLiking ? "#e7f1ff" : "#007bff",
            color: isLiking ? "#555" : "#fff",
            cursor: isLiking ? "not-allowed" : "pointer",
          }}
        >
          Like
        </button>
      </div>
    </div>
  );
}