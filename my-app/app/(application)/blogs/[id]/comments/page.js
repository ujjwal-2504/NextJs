async function Comments({ params }) {
  const { id } = await params;
  return <div>Comments {id}</div>;
}

export default Comments;
