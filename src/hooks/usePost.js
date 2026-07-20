import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/posts";

export function usePosts() {
  return useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}