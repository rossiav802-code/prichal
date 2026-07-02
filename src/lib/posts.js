import { supabase } from "./supabaseClient.js";

export async function fetchPosts() {
  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, content, created_at, author_id, profiles!posts_author_id_fkey(username), likes(user_id), comments(count)"
    )
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function fetchPostsByAuthor(authorId) {
  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, content, created_at, author_id, profiles!posts_author_id_fkey(username), likes(user_id), comments(count)"
    )
    .eq("author_id", authorId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function createPost(authorId, content) {
  const { error } = await supabase.from("posts").insert({ author_id: authorId, content });
  if (error) throw error;
}

export async function toggleLike(postId, userId, alreadyLiked) {
  if (alreadyLiked) {
    const { error } = await supabase.from("likes").delete().match({ post_id: postId, user_id: userId });
    if (error) throw error;
  } else {
    const { error } = await supabase.from("likes").insert({ post_id: postId, user_id: userId });
    if (error) throw error;
  }
}

export async function fetchComments(postId) {
  const { data, error } = await supabase
    .from("comments")
    .select("id, text, created_at, author_id, profiles!comments_author_id_fkey(username)")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data;
}

export async function addComment(postId, authorId, text) {
  const { error } = await supabase.from("comments").insert({ post_id: postId, author_id: authorId, text });
  if (error) throw error;
}