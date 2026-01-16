export default function blogsAPI(req, res) {
  let blogData = [
    { id: 1, slug: "blog-1", title: "Blog 1", content: "Blog 1 content" },
    { id: 2, slug: "blog-2", title: "Blog 2", content: "Blog 2 content" },
    { id: 3, slug: "blog-3", title: "Blog 3", content: "Blog 3 content" },
  ];

  console.log(req.method);

  if (req.method === "GET")
 {

    return res.status(200).json({ message: "Fetch Successful", data: blogData });
  }

  if (req.method === "POST") 
{
    const { title, content } = req.body;
    blogData.push({ id: blogData.length + 1, title, content });
    return res.status(200).json({ message: "Blog created successfully", data: blogData });
  }

  return res.status(405).json({ message: "Method not allowed" });
}
