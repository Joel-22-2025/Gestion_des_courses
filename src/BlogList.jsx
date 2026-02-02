import { Link } from 'react-router-dom';

const BlogList = ({ blogs, title }) => {
  return (
    <div>
      <h2>{title}</h2>
      {blogs.map(blog => (
        <div key={blog.id} className="blog-preview">
          <Link to={`/blogs/${blog.id}`}>
            <h2>{blog.title}</h2>
          </Link>
          <p>Ecrit par {blog.author}</p>
        </div>
      ))}
    </div>
  );
};

export default BlogList;
