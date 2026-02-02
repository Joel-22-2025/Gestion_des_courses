import { useParams } from "react-router-dom";

 
 const BlogDetails = () => {

    const {id} = useParams();

    return(
        <>
            <h1 className="text-center text-2xl mt-30">Bienvenue sur le page ayant pour id : {id} </h1>
        </>
    )
 }

 export default BlogDetails;