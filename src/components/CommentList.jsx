import { useState } from "react";

function formatTime(iso) {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function CommentList({ comments, onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <div className="comments">
      {comments.length === 0 && <p className="comments__empty">Комментариев пока нет.</p>}
      <ul className="comments__list">
        {comments.map((comment) => (
          <li key={comment.id} className="comments__item">
            <span className="comments__time">{formatTime(comment.created_at)}</span>
            <span className="comments__author">{comment.profiles?.username ?? "гость"}</span>
            <p className="comments__text">{comment.text}</p>
          </li>
        ))}
      </ul>
      <form className="comments__form" onSubmit={handleSubmit}>
        <input
          className="comments__input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Оставить запись в журнале…"
        />
        <button className="comments__send" type="submit" disabled={!text.trim()}>
          Отправить
        </button>
      </form>
    </div>
  );
}
