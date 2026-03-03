function BlogDetail({ blog, goBack }) {
  return (
    <div className="detail">
      <button onClick={goBack}>⬅ Back</button>
      <img src={blog.image} alt={blog.title} />
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
    </div>
  );
}

export default BlogDetail;