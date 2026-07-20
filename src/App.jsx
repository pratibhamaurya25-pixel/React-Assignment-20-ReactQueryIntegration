import { useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePosts } from "./hooks/usePost.js";
import { likePost } from "./api/posts";
import PostList from "./components/PostList";

export default function App() {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePosts();

  const likeMutation = useMutation({
    mutationFn: likePost,
    onMutate: async (post) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previousData = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (oldData) => {
        if (!oldData?.pages) return oldData;

        const updatedPages = oldData.pages.map((page) =>
          page.posts.map((item) =>
            item.id === post.id ? { ...item, likes: item.likes + 1 } : item
          )
        );

        return {
          ...oldData,
          pages: updatedPages.map((posts) => ({ posts })),
        };
      });

      return { previousData };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["posts"], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleLike = (post) => {
    likeMutation.mutate(post);
  };

  const loadMoreRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const firstEntry = entries[0];

      if (firstEntry.isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  return (
    <div
      style={{
        width: "700px",
        margin: "20px auto",
      }}
    >
      <h1>Infinite Scroll Posts</h1>

      <PostList
        data={data}
        onLike={handleLike}
        isLiking={likeMutation.isLoading}
      />

      <div
        ref={loadMoreRef}
        style={{
          textAlign: "center",
          padding: "20px",
        }}
      >
        {isFetchingNextPage
          ? "Loading more posts..."
          : hasNextPage
          ? "Scroll Down"
          : "No More Posts"}
      </div>
    </div>
  );
}