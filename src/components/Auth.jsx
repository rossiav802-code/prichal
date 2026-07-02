import { useState } from "react";
import { supabase } from "../lib/supabaseClient.js";

export default function Auth() {
  const [mode, setMode] = useState("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setPending(true);
    try {
      if (mode === "in") {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
      } else {
        const { data, error: err } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username } },
        });
        if (err) throw err;
        if (!data.session) {
          setNotice("Аккаунт создан. Проверьте почту и подтвердите её, потом войдите.");
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="login">
      <div className="login__card">
        <h1 className="login__title">Причал</h1>
        <p className="login__subtitle">Место, куда причаливают мысли</p>

        <div className="login__tabs">
          <button
            type="button"
            className={mode === "in" ? "login__tab login__tab--active" : "login__tab"}
            onClick={() => {
              setMode("in");
              setError(null);
              setNotice(null);
            }}
          >
            Вход
          </button>
          <button
            type="button"
            className={mode === "up" ? "login__tab login__tab--active" : "login__tab"}
            onClick={() => {
              setMode("up");
              setError(null);
              setNotice(null);
            }}
          >
            Регистрация
          </button>
        </div>

        <form className="login__form" onSubmit={handleSubmit}>
          {mode === "up" && (
            <input
              className="login__input"
              placeholder="Имя пользователя"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          )}
          <input
            className="login__input"
            type="email"
            placeholder="Почта"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="login__input"
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          {error && <p className="login__error">{error}</p>}
          {notice && <p className="login__notice">{notice}</p>}
          <button className="login__submit" type="submit" disabled={pending}>
            {pending ? "Секунду…" : mode === "in" ? "Войти" : "Создать аккаунт"}
          </button>
        </form>
      </div>
    </div>
  );
}
