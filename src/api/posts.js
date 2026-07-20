import axios from "axios";

const API = "http://localhost:3001/posts";

export const fetchPosts = async ({ pageParam = 1 }) => {
  const response = await axios.get(API);
  const allPosts = Array.isArray(response.data)
    ? response.data
    : response.data?.data;

  if (!Array.isArray(allPosts)) {
    throw new Error("Unexpected response format from posts API");
  }

  const pageSize = 5;
  const startIndex = (pageParam - 1) * pageSize;
  const pagePosts = allPosts.slice(startIndex, startIndex + pageSize);
  const hasNextPage = startIndex + pageSize < allPosts.length;

  return {
    posts: pagePosts,
    nextPage: hasNextPage ? pageParam + 1 : undefined,
  };
};

export const likePost = async (post) => {
  const response = await axios.patch(`${API}/${post.id}`, {
    likes: post.likes + 1,
  });

  return response.data;
};