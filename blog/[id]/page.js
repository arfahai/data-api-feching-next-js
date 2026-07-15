const Blog1 =async({params}) =>{
      const { id } = await params

    return <h1>singlepost:{id}</h1>};
  
export default Blog1;