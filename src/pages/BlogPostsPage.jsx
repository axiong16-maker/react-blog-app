import { Link } from "react-router-dom";
import posts from "../data/post";


export default function BlogPostsPage() {
 return (
   <div className="max-w-4xl mx-auto">
     <h1 className="text-4xl font-bold mb-8 text-slate-900 text-center">Blog Posts</h1>
     {posts.map((post) => (
       <article key={post.id} className="bg-white/30 backdrop-blur-md rounded-2xl p-6 mb-6 border border-slate-300 shadow-lg hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl">
         <h2 className="text-3xl font-bold text-slate-900 mb-2">{post.title}</h2>
         <p className="text-slate-700 text-sm mb-3 flex items-center gap-2">
           <span>✍️</span>
           {post.author} • {post.date}
         </p>
         <p className="text-slate-800 mb-4 leading-relaxed">{post.excerpt}</p>
         <Link
           to={`/post/${post.id}`}
           className="inline-flex items-center gap-2 bg-gradient-to-r from-slate-700 to-slate-900 text-white font-semibold px-6 py-2 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl"
         >
           Read more →
         </Link>
       </article>
     ))}
   </div>
 );
}
