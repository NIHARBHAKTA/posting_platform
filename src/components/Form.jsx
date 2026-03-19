import { useForm } from 'react-hook-form';

const Form = ({ fn, userDataFn }) => {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    return (
        <div id='form-wrapper'>

            <i
                id="cross"
                className="ri-close-large-fill"
                onClick={() => fn(true)}
            ></i>

            <form id='form' onSubmit={handleSubmit(userDataFn)}>
                <h2>Create New Post</h2>

                {/* Name */}
                <input
                    placeholder="Enter your name"
                    {...register('name', {
                        required: "Name is required",
                        minLength: {
                            value: 3,
                            message: "Minimum 3 characters"
                        }
                    })}
                />
                {errors.name && <p className="error">{errors.name.message}</p>}

                {/* Title */}
                <input
                    placeholder="Enter post title"
                    {...register('postTitle', {
                        required: "Title is required",
                        minLength: {
                            value: 5,
                            message: "Minimum 5 characters"
                        }
                    })}
                />
                {errors.postTitle && <p className="error">{errors.postTitle.message}</p>}

                {/* Description */}
                <textarea
                    placeholder="Enter description"
                    {...register('description', {
                        required: "Description is required",
                        minLength: {
                            value: 10,
                            message: "Minimum 10 characters"
                        }
                    })}
                />
                {errors.description && <p className="error">{errors.description.message}</p>}

                {/* Image */}
                <input
                    type="file"
                    {...register('Image', {
                        required: "Image is required"
                    })}
                />
                {errors.Image && <p className="error">{errors.Image.message}</p>}

                <div id='buttons'>
                    <button>Post</button>
                </div>

            </form>
        </div>
    )
}

export default Form