export default function Contact() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-4">Submit News ✍️</h1>

      <form className="max-w-md mx-auto flex flex-col gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded"
        />

        <input
          type="text"
          placeholder="News Title"
          className="p-2 border rounded"
        />

        <textarea
          placeholder="News Content"
          className="p-2 border rounded"
        />

        <button className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800">
          Submit
        </button>

      </form>

    </div>
  );
}