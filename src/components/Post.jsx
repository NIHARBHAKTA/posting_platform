const Post = ({ data, id, deleteCard, editCard }) => {
    return (
        <div id='posts'>

            <div id='image'>
                {data.image && <img src={data.image} alt="" />}
            </div>

            <div id="details">

                <div id="details-top">
                    <h3>{data.name}</h3>
                    <h4>{id + 1}</h4>
                </div>

                <h5>{data.postTitle}</h5>
                <h5>{data.description}</h5>
            </div>

            <div id='edit-remove-buttons'>
                <button className='button' onClick={() => editCard(id)}>
                    Edit
                </button>

                <button className='button' onClick={() => deleteCard(id)}>
                    Remove
                </button>
            </div>

        </div>
    )
}

export default Post