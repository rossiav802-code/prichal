import { useState } from "react";

export default function PostComposer({ onSubmit, pending }) {
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setContent("");
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <textarea
        className="composer__textarea"
        placeholder="Что видно с причала сегодня?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
      />
      <div className="composer__footer">
        <span className="composer__hint">{content.length}/500</span>
        <button className="composer__submit" type="submit" disabled={pending || !content.trim()}>
          {pending ? "Отправляю…" : "Опубликовать"}
        </button>
      </div>
    </form>
  );
}
