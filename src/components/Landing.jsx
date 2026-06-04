import React from "react";
import "../landing.css";

const stories = [
  "john",
  "emma",
  "alex",
  "sophia",
  "david",
  "mike",
];

const posts = [
  {
    id: 1,
    user: "john_doe",
    image: "https://picsum.photos/600/500?random=1",
    likes: "2,345",
    caption: "Enjoying the weekend 🌴",
  },
  {
    id: 2,
    user: "emma_watson",
    image: "https://picsum.photos/600/500?random=2",
    likes: "5,892",
    caption: "Coffee and coding ☕💻",
  },
];

function Landing() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2>Instagram</h2>

        <input
          type="text"
          placeholder="Search"
          className="search"
        />

        <div className="nav-icons">
          <span>🏠</span>
          <span>💬</span>
          <span>➕</span>
          <span>❤️</span>
          <span>👤</span>
        </div>
      </nav>

      {/* Stories */}
      <div className="stories">
        {stories.map((story, index) => (
          <div key={index} className="story">
            <img
              src={`https://i.pravatar.cc/150?img=${index + 10}`}
              alt={story}
            />
            <p>{story}</p>
          </div>
        ))}
      </div>

      {/* Feed */}
      <div className="feed">
        {posts.map((post) => (
          <div className="post" key={post.id}>
            <div className="post-header">
              <img
                src={`https://i.pravatar.cc/150?img=${post.id}`}
                alt={post.user}
              />
              <span>{post.user}</span>
            </div>

            <img
              src={post.image}
              alt="post"
              className="post-image"
            />

            <div className="post-actions">
              ❤️ 💬 📤
            </div>

            <p className="likes">
              <strong>{post.likes} likes</strong>
            </p>

            <p>
              <strong>{post.user}</strong> {post.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Landing;