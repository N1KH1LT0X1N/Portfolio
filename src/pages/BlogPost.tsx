import { Navigate } from "react-router-dom";

const BlogPost = () => {
  // All blogs are in "Coming Soon" status; redirect to /blog
  return <Navigate to="/blog" replace />;
};

export default BlogPost;
