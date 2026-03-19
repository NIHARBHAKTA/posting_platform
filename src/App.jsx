import { useState } from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import Edit from './components/Edit'

const App = () => {

  const [toggle, setToggle] = useState(true)
  const [posts, setPosts] = useState([])
  const [editIndex, setEditIndex] = useState(null)
  const [editToggle, setEditToggle] = useState(false)

  // Create Post
  const usersData = (data) => {
    const newPost = {
      ...data,
      image: data.Image[0] ? URL.createObjectURL(data.Image[0]) : null
    }

    setPosts([...posts, newPost])
    setToggle(true)
  }

  // Delete
  const deleteCard = (index) => {
    const updatedPosts = posts.filter((_, i) => i !== index)
    setPosts(updatedPosts)
  }

  // Open Edit
  const editCard = (index) => {
    setEditIndex(index)
    setEditToggle(true)
  }

  // Update Post
  const updatePost = (data) => {
    const updatedPosts = [...posts]

    updatedPosts[editIndex] = {
      ...data,
      image: data.Image[0]
        ? URL.createObjectURL(data.Image[0])
        : posts[editIndex].image
    }

    setPosts(updatedPosts)
    setEditToggle(false)
    setEditIndex(null)
  }

  return (
    <div id="main-container">

      {/*  EDIT MODAL */}
      {editToggle && (
        <Edit
          fn={setEditToggle}
          updatePost={updatePost}
          defaultData={posts[editIndex]}
        />
      )}

      {toggle
        ? <Navbar 
            fn={setToggle} 
            posts={posts} 
            deleteCard={deleteCard} 
            editCard={editCard} 
          />
        : <Form 
            fn={setToggle} 
            userDataFn={usersData} 
          />
      }

    </div>
  )
}

export default App