import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient.js";
import { createPost, fetchPosts, fetchPostsByAuthor, toggleLike } from "./lib/posts.js";
import Header from "./components/Header.jsx";
import Auth from "./components/Auth.jsx";
import PostComposer from "./components/PostComposer.jsx";
import PostCard from "./components/PostCard.jsx";

export default function App() {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState("feed");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const userId = session?.user?.id;
  const username = session?.user?.user_metadata?.username ?? session?.user?.email;

  useEffect(() => {
    if (!userId) return;
    loadPosts();
  }, [userId, view]);

  async function loadPosts() {
    setLoading(true);
    setError(null);
    try {
      const data = view === "profile" ? await fetchPostsByAuthor(userId) : await fetchPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreatePost(content) {
    setPosting(true);
    try {
      await createPost(userId, content);
      await loadPosts();
    } catch (err) {
      setError(err.message);
    } finally {
      setPosting(false);
    }
  }

  async function handleToggleLike(post) {
    const liked = post.likes.some((like) => like.user_id === userId);
    try {
      await toggleLike(post.id, userId, liked);
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    setView("feed");
  }

  if (!ready) return null;

  if (!session) {
    return (
      <>
        <Header />
        <Auth />
      </>
    );
  }

  return (
    <>
      <Header
        username={username}
        view={view}
        onGoFeed={() => setView("feed")}
        onGoProfile={() => setView("profile")}
        onSignOut={handleSignOut}
      />
      <div className="page">
        {view === "feed" && <PostComposer onSubmit={handleCreatePost} pending={posting} />}
        {view === "profile" && <p className="page__title">Ваши записи</p>}

        {loading && <p className="page__status">Разбираем записи в журнале…</p>}
        {error && <p className="page__status page__status--error">{error}</p>}
        {!loading && posts.length === 0 && (
          <p className="page__empty">
            {view === "profile" ? "Вы ещё ничего не записали." : "Здесь пока тихо. Напишите первую запись."}
          </p>
        )}

        {posts.map((post) => (
          <PostCard key={post.id} post={post} userId={userId} onToggleLike={() => handleToggleLike(post)} />
        ))}
      </div>
    </>
  );
}
