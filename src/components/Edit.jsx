import { useForm } from 'react-hook-form';

const Edit = ({ fn, updatePost, defaultData }) => {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            name: defaultData?.name,
            postTitle: defaultData?.postTitle,
            description: defaultData?.description
        }
    })

    return (
        <div id='form-wrapper-edit'>

            <form id='form' onSubmit={handleSubmit(updatePost)}>

                <i
                    id="cross"
                    className="ri-close-large-fill"
                    onClick={() => fn(false)}
                ></i>

                <h2>Edit Post</h2>

                {/* Name */}
                <input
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
                    {...register('postTitle', {
                        required: "Title is required",
                    })}
                />
                {errors.postTitle && <p className="error">{errors.postTitle.message}</p>}

                {/* Description */}
                <textarea
                    {...register('description', {
                        required: "Description is required",
                    })}
                />
                {errors.description && <p className="error">{errors.description.message}</p>}

                {/* Image (optional in edit) */}
                <input
                    type="file"
                    {...register('Image')}
                />

                <div id='buttons'>
                    <button>Update</button>
                </div>

            </form>
        </div>
    )
}

export default Edit