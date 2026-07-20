import PostCard from "./PostCard";

export default function PostList({ data, onLike, isLiking }) {
  if (!data?.pages || data.pages.length === 0) {
    return <p>No posts available yet.</p>;
  }

  return (
    <>
      {data.pages.map((page, pageIndex) => (
        <div key={pageIndex}>
          {page.posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={onLike}
              isLiking={isLiking}
            />
          ))}
        </div>
      ))}
    </>
  );
}