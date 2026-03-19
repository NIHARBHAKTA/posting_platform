import Post from './Post'

const Navbar = ({ fn, posts, deleteCard, editCard }) => {
  return (
    <div id="main-container">

      <div id="nav-bar">
        <div id="left">
          <img id="logo" src="logo.png" alt="logo" />
        </div>

        <div id="right">
          <button onClick={() => fn(false)} id="new-post-btn">
            + Create New Post
          </button>
        </div>
      </div>

      <div id='post-container'>
        {posts.length === 0 ? (
          <h3>No posts yet...</h3>
        ) : (
          posts.map((post, index) => (
            <Post
              key={index}
              id={index}
              data={post}
              deleteCard={deleteCard}
              editCard={editCard}
            />
          ))
        )}
      </div>

    </div>
  )
}

export default Navbar