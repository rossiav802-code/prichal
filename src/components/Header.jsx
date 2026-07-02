export default function Header({ username, view, onGoFeed, onGoProfile, onSignOut }) {
  return (
    <header className="header">
      <div className="header__inner">
        <button className="header__logo" onClick={onGoFeed}>
          Причал
        </button>
        {username && (
          <div className="header__nav">
            <button
              className={view === "profile" ? "header__user header__user--active" : "header__user"}
              onClick={onGoProfile}
            >
              {username}
            </button>
            <button className="header__signout" onClick={onSignOut}>
              Выйти
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
