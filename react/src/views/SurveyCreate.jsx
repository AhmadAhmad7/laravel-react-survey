import TButton from '../core/TButton'
import HeaderPage from '../component/HeaderPage'
import axiosClient from '../axios.js'
import { PhotoIcon } from '@heroicons/react/24/solid'
import { use, useEffect, useState } from 'react'
import { data, useNavigate, useParams } from 'react-router-dom'
import SurveyQuestions from '../component/SurveyQuestions.jsx'
import { useStateContext } from '../contexts/ContextProvider.jsx'
import { LinkIcon, TrashIcon } from '@heroicons/react/20/solid'

export default function SurveyCreate() {
const [survey,setSurvey] = useState({
    title: "",
    slug: "",
    status: false,
    description: "",
    image: null,
    image_url: null,
    expire_date: "",
    questions: [],
})
    const navigate = useNavigate();

    const [errors, setErrors] = useState({})
    const {id} = useParams();
    const [loading,setLoading] =useState(false);
    const {setToast} =useStateContext()

   
const onImageChoose = (ev) =>{
  const file= ev.target.files[0];
  const reader = new FileReader();
  reader.onload =()=>{
    setSurvey({
      ...survey,
      image: file,
      image_url:reader.result,
    })
    ev.target.value=""
  }
  reader.readAsDataURL(file)
}

const onsubmit =(ev)=>{
  ev.preventDefault();
  const payload = {...survey}
  if(payload.image){
    payload.image = payload.image_url
  }
   delete payload.image_url;
  let res = null;
   if(id){
   res = axiosClient.put(`/survey/${id}`,payload)
  }else{
   res = axiosClient.post('/survey',payload)

  }
   res.then(res =>{
    console.log(res);
    navigate('/surveys')
    if(id){
        setToast({message:'Survey has been updated successfully ',type:'info',show:true})
    }else{
    setToast({message:'Survey has been created successfully',type:'success',show:true})
    }
   })
   .catch((err)=>{
      if(err && err.response){
        const apiErrors = {}
          Object.keys(err.response.data.errors).forEach(key=>{
            if (Array.isArray(err.response.data.errors[key])) {
              apiErrors[key] = err.response.data.errors[key][0]
            }else{
              apiErrors[key] = err.response.data.errors[key]
            }
          })
          setErrors(apiErrors)
        }
   })
  
  
}

const onQuestionsUpdate =(questions) =>{
setSurvey({
  ...survey,
  questions
})
}

// const onDelete = ()=>{
//   console.log('delete');
  
// }

 useEffect(()=>{
     if(id){
    
      setLoading(true)
      axiosClient.get(`/survey/${id}`)
      .then(({data}) =>{
         const surveyData = data.data || data; 
        setSurvey(surveyData)
        console.log(survey);
      setLoading(false)
    })
   }
 },[])

  return (
      <div>
         <div className="flex justify-end gap-2">
              <TButton  variant='success' to={`/survey/public/${survey.slug}`}>
                <LinkIcon className="h-4 w-4 mr-2" />
                Public Link
              </TButton>
              
        </div>
      <HeaderPage title= {!id ? 'Create New Survey' : 'Update Survey'}    />
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-3xl mx-auto">
        {/* <pre>{JSON.stringify(survey,undefined,2)}</pre> */}
       {loading &&  <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>}
       {!loading &&  
       <form onSubmit={onsubmit} method="POST" className="space-y-6">
              
          {/* Image field with preview */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Survey Image
            </label>
            
            <div className="flex flex-col items-center space-y-4">
              {/* Image preview - with image state */}
              {survey.image_url && (
                  <div className="relative w-full max-w-md h-48 rounded-xl overflow-hidden border-2 border-gray-200">
                  <img 
                    src={survey.image_url}
                    alt="" 
                    className="w-full h-full object-cover"
                  />
                 
              </div>
              )}

              {!survey.image_url && (
                <span className='flex justify-center items-center text-gray-400 h-12 w-12 overflow-hidden rounded-full bg-gray-100'>
                  <PhotoIcon  className='h-8 w-8'/>
                </span>
              )}

              {errors.image && (
            <div className="flex items-center gap-1 text-red-500 text-sm mt-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{errors.image}</span>
            </div>
        )}
           <button
                    type="button"
                    className="relative ml-5 rounded-md border border-gray-300 bg-white py-2 px-3 text-sm font-medium leading-4 text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  >
                    <input
                      type="file"
                      className="absolute left-0 top-0 right-0 bottom-0 opacity-0"
                      onChange={onImageChoose}
                    />
                    Chosse Image
                  </button>
               
            </div>
          </div>

          {/* Title field */}
          <div className="space-y-2">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Survey Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={survey.title}
              onChange={(ev)=>{setSurvey({...survey,title:ev.target.value})}}
               className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition
                  ${errors.title ? 'border-red-500 bg-red-50' : ''}
                  `}
              placeholder="Enter survey title"
            />
            {errors.title && (
               <div className="flex items-center gap-1 text-red-500 text-sm mt-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{errors.title}</span>
              </div>
            )}
             
          </div>

          {/* Description field */}
          <div className="space-y-2">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows="5"
              value={survey.description || ""}
              onChange={(ev)=>{setSurvey({...survey,description:ev.target.value})}}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition
                ${errors.description ? 'border-red-500 bg-red-50' :''}
                `}
              placeholder="Enter survey description"
            />
             {errors.description && (
               <div className="flex items-center gap-1 text-red-500 text-sm mt-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{errors.description}</span>
              </div>
            )}
          </div>

          {/* Expire date and status in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Expire date */}
            <div className="space-y-2">
              <label htmlFor="expire_date" className="block text-sm font-medium text-gray-700">
                Expire Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="expire_date"
                value={survey.expire_date}
                name="expire_date"
                onChange={(ev)=>{setSurvey({...survey,expire_date:ev.target.value})}}
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition
                  ${errors.expire_date ? 'border-red-500 bg-red-50' : ''}
                  `}
              />
               {errors.expire_date && (
               <div className="flex items-center gap-1 text-red-500 text-sm mt-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{errors.expire_date}</span>
              </div>
            )}
            </div>

            {/* Status (Active/Inactive) */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Status
              </label>
              <div className="flex items-center h-10">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="status"
                    checked={survey.status}
                    
                    onChange={(ev)=>{setSurvey({...survey,status:ev.target.checked})}}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Active</span>
                </label>
                <span className="ml-4 text-xs text-gray-500">
                  Survey is active and visible
                </span>
              </div>
            </div>
          </div>

              <SurveyQuestions  questions={survey.questions || []} onQuestionsUpdate={onQuestionsUpdate}  />

          {/* Action buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <TButton
              type="button"
              variant="secondary"
              size="md"
            >
              Cancel
            </TButton>
            
            <TButton
              type="submit"
              variant="primary"
              size="md"
              icon={<TButton.Icons.Save />}
            >
              { id ?  'Update Survey' : 'Create Survey' }
            </TButton>
          </div>
        </form>}
      </div>
    </div>
  )
}
