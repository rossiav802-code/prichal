import { useEffect, useState } from "react";
import LikeButton from "./LikeButton.jsx";
import CommentList from "./CommentList.jsx";
import { addComment, fetchComments } from "../lib/posts.js";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("ru-RU", { day: "2-digit", month: "long" });
}

export default function PostCard({ post, userId, onToggleLike }) {
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentsCount, setCommentsCount] = useState(post.comments[0]?.count ?? 0);

  const liked = post.likes.some((like) => like.user_id === userId);

  useEffect(() => {
    if (!open) return;
    fetchComments(post.id).then(setComments).catch(() => {});
  }, [open, post.id]);

  async function handleAddComment(text) {
    await addComment(post.id, userId, text);
    const fresh = await fetchComments(post.id);
    setComments(fresh);
    setCommentsCount(fresh.length);
  }

  return (
    <article className="card">
      <div className="card__head">
        <span className="card__author">{post.profiles?.username ?? "гость"}</span>
        <span className="card__date">{formatDate(post.created_at)}</span>
      </div>
      <p className="card__content">{post.content}</p>
      <div className="card__actions">
        <LikeButton liked={liked} count={post.likes.length} onToggle={onToggleLike} />
        <button className="card__comments-toggle" onClick={() => setOpen((v) => !v)}>
          {commentsCount} записей
        </button>
      </div>
      {open && <CommentList comments={comments} onAdd={handleAddComment} />}
    </article>
  );
}
