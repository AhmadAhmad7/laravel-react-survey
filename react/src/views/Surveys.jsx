import { useEffect, useState } from "react";
import HeaderPage from "../component/HeaderPage";
import SearchFilter from "../component/SearchFilter";
import SurveyListItem from "../component/SurveyListItem";
import { useStateContext } from "../contexts/ContextProvider"
import axiosClient from "../axios.js";
import PaginationLinks from "../component/PaginationLinks.jsx";
import router from '../router.jsx'
export default function Surveys() {

  
  const [surveys,setSurveys] = useState([])
  const [meta,setMeta] = useState({})
  const [loading,setLoading] =useState(false);
  const {setToast} = useStateContext();
  const onPageClick = (link) => {
      getSurveys(link.url);
    };
    const getSurveys = (url) => {
    url = url || "/survey";
    
    axiosClient.get(url).then(({ data }) => {
      setSurveys(data.data);
      setMeta(data.meta);
    
        });
      };

   const handleDelete =(id) =>{
    if (window.confirm('Are You sure Delete this survey?'))
      setLoading(true)
      setTimeout(() => {
         axiosClient.delete(`/survey/${id}`)
      .then(()=>{
        
        getSurveys()
        setLoading(false)
        setToast({message:'Survey has been deleted successfully' , type:'warning',show:true})
      })
      }, 500);
      
  }

     useEffect(() => {
      setLoading(true)
        setTimeout(() => {
        getSurveys();
      }, 500);
      
        setLoading(false)
      }, []);

  return (
    <div>
      {/* Page Header with Create Button */}
        <HeaderPage title="Surveys" button={true} />

      {loading &&  <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>}
      
           {surveys.length === 0 && <div className="py-8 text-center text-gray-700"> You don't have any surveys</div>}
      {!loading && 
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {surveys.map((survey) => (
              <SurveyListItem
                survey={survey}
                key={survey.id}
                handleDelete = {()=> handleDelete(survey.id)}
              />
            ))}

      </div>
       }
      {meta.total > meta.per_page && <PaginationLinks meta={meta} onPageClick={onPageClick}/>
 }
    </div>
  )
}
