'use client'
import { use } from 'react'

function Posts({promise}){
    const allPosts = use(promise)

    return(
        <div>
        {posts.map((post) => {
          return (
            <div className="border">
              <Link href={`/blog/${post.id}`}>


                <h2 className="text-indigo-500">{post.title}</h2>
              </Link>
              <p>{post.body}</p>
            </div>
          );
        })}
      </div>
    )
}