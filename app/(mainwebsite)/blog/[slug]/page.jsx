async function blogs({ params }) {
  const { slug } = await params;
  return <h1>Blog:{slug}</h1>;
}
export default blogs;
