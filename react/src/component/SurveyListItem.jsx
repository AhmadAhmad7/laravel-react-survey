import React from 'react'
import TButton from '../core/TButton'
import axiosClient from '../axios'
import { useNavigate } from 'react-router-dom'

export default function SurveyListItem({survey,handleDelete}) {
const parseCustomDate = (dateString) => {
  //  format: '2024-01-15 14:30:00'
  const [datePart, timePart] = dateString.split(' ');
  const [year, month, day] = datePart.split('-');
  const [hours, minutes, seconds] = timePart.split(':');
  
  // Create date assuming it's UTC
  return new Date(Date.UTC(
    parseInt(year), 
    parseInt(month) - 1, 
    parseInt(day), 
    parseInt(hours), 
    parseInt(minutes), 
    parseInt(seconds)
  ));
};
const getDaysAgo = (createdAt) => {
  if (!createdAt) return 'unknown';
  
  const created = parseCustomDate(createdAt);
  const now = new Date();
  const diffTime = now - created;
  const diffSeconds = Math.floor(diffTime / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffDays > 0) {
    return diffDays === 1 ? '1 day ago' : `${diffDays} days ago`;
  }
  
  if (diffHours > 0) {
    return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
  }
  
  if (diffMinutes > 0) {
    return diffMinutes === 1 ? '1 minute ago' : `${diffMinutes} minutes ago`;
  }
  
  if (diffSeconds > 0) {
    return diffSeconds <= 5 ? 'just now' : `${diffSeconds} seconds ago`;
  }
  
  return 'just now';
};
  return (
   <>
          <div key={survey.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition p-6">
          <div className="flex items-start justify-between mb-4">
           {survey.image_url && (
              <div className="w-full h-48 overflow-hidden">
                <img 
                  src={survey.image_url} 
                  alt={survey.title || 'Survey image'}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  
                />
              </div>
            )}
{survey.status ? 
  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">Active</span> : 
  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-medium">Inactive</span>
}          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{survey.title}</h3>
         <p className="text-sm text-gray-600 mb-4">
            {survey.description.replace(/<[^>]*>/g, '').slice(0, 250)}
            {survey.description.replace(/<[^>]*>/g, '').length > 100 ? '...' : ''}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            
            <span className="flex items-center text-gray-500 text-sm">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Created {getDaysAgo(survey.created_at)}
          </span>
          </div>
          <div className="flex justify-between items-center space-x-2">
            <TButton
              to ={`/surveys/${survey.id}`}
              variant="success"
              size="sm"
              icon={<TButton.Icons.Edit />}
            >
              Edit
            </TButton>

          <div className='flex '>
  
        

           <TButton
           className=''
            onClick={handleDelete}
            variant="danger"
            size="sm"
            icon={<TButton.Icons.Delete />}
          >
            Delete
          </TButton>
              </div>

          </div>
        </div>
   </>
  )
}
