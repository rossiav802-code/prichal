export default function LikeButton({ liked, count, onToggle }) {
  return (
    <button
      className={"like" + (liked ? " like--dropped" : "")}
      onClick={onToggle}
      aria-pressed={liked}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" className="like__icon">
        <path
          d="M12 2v6m0 0a3 3 0 1 0 0 0zM12 8v13m-7-7c0 4 3 7 7 7s7-3 7-7M5 14H3m18 0h-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="like__count">{count}</span>
    </button>
  );
}
