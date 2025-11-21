function Post({ head, content, children }) {
  return (
    <div className="post">
      <h2>{head}</h2>
      {children}
      <hr />
      <h3>{content}</h3>
    </div>
  );
}

export default Post;
