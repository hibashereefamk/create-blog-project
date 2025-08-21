// BlogDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function BlogDetails() {
  const { id } = useParams();   // get blog id from URL
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:6969/blogs/${id}`)  
      .then(res => setBlog(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!blog) return <h2>Loading blog...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
    </div>
  );
}

export default BlogDetails;
