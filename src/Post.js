function Post(props)
{
    return (
            <div>
                <fieldset>
                <h2>Range</h2>
                    <legend style={{fontWeight:"bold"} }>{props.title}</legend>
                <p>{props.content}</p>
                </fieldset>
            </div>
        )
}
export default Post;