import Link from "next/link";
import { Suspense } from 'react'
import Posts from "./component/posts"

async function BlogPage() {
  //  const data = await fetch("https://jsonplaceholder.typicode.com/posts")
  //  const posts = await data.json()
  //  const posts = [
  //   {
  //     id: 1,
  //     title: "post ",
  //   },
  //   {
  //     id: 2,
  //     title: "JavaScript",
  //   },
  // ];


   const promise = fetch("https://jsonplaceholder.typicode.com/posts").then((res)=>res.json());
  
  return (
    <div>
      <h1>Blog Posts</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Posts promise={promise} />
      </Suspense>

      
    </div>
  );
}

export default BlogPage;