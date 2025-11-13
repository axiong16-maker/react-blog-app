export default function ContactPage() {
   return (
     <div className="max-w-3xl mx-auto">
       <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
       <form className="flex flex-col space-y-4">
         <div>
           <label className="block mb-1 font-semibold">Name:</label>
           <input
             type="text"
             placeholder="Your name"
             className="border p-2 rounded w-full"
           />
         </div>
         <div>
           <label className="block mb-1 font-semibold">Email:</label>
           <input
             type="email"
             placeholder="Your email"
             className="border p-2 rounded w-full"
           />
         </div>
         <div>
           <label className="block mb-1 font-semibold">Message:</label>
           <textarea
             placeholder="Your message"
             className="border p-2 rounded w-full"
             rows={5}
           />
         </div>
         <button
           type="submit"
           className="bg-blue-500 text-white py-2 rounded w-32"
         >
           Submit
         </button>
       </form>
     </div>
   );
 }
