import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";


export default function App() {
 return (
   <div className="min-h-screen flex flex-col bg-gradient-to-br from-yellow-100 to-yellow-300">
     <Header />
     <main className="flex-1 p-6">
       <Routes>
         <Route path="/" element={<BlogPostsPage />} />
         <Route path="/post/:id" element={<IndividualPostPage />} />
         <Route path="/contact" element={<ContactPage />} />
       </Routes>
     </main>
     <Footer />
   </div>
 );
}
