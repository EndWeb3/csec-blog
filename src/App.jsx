import useLocalStorage from "./hooks/useLocalStorage";
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [myPosts, setMyPosts] = useLocalStorage("myPosts", []);
  const allPosts = [...myPosts, ...posts];

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        const withAuthors = data.map((post) => ({
          ...post,
          author: `User ${post.userId}`,
        }));
        setPosts(withAuthors);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Could not load posts. Please try again later.");
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const addPost = (newPost) => {
    setMyPosts((current) => [{ ...newPost, id: Date.now() }, ...current]);
  };

  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<Home posts={allPosts} loading={loading} error={error} />}
          />
          <Route
            path="/posts/:id"
            element={<PostDetail posts={allPosts} loading={loading} />}
          />
          <Route path="/new" element={<NewPost onAdd={addPost} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">Built with React by Nahom</footer>
    </div>
  );
}

export default App;
