import {createBrowserRouter, Navigate} from 'react-router-dom';
import Dashboard from './views/Dashboard.jsx';
import Surveys from './views/Surveys.jsx';
import Login from './views/Login.jsx';
import Signup from './views/Signup.jsx';
import GuestLayout from './layout/GuestLayout.jsx';
import DefaultLayout from './layout/DefaultLayout.jsx';
import SurveyCreate from './views/SurveyCreate.jsx';
import SurveyPublicView from './component/SurveyPublicView.jsx';
const router = createBrowserRouter([

  
    {
        path : '/',
        element: <DefaultLayout />,
        children :[
            {
                path: '/dashboard',
                element : <Navigate to='/' />
             },
             {
                path: '/',
                element : <Dashboard />
             },
            {
                path: '/surveys',
                element : <Surveys />
            },
            {
                path: '/surveys/create',
                element : <SurveyCreate />
            },
             {
                path: '/surveys/:id',
                element : <SurveyCreate />
            },
        ]
    },

    {
        path :'/',
        element : <GuestLayout />,
        children:[
                    {
                path: '/login',
                element : <Login />
            },
            {
                path: '/signup',
                element : <Signup />
            },
        ]
    },
    {
        path :'/survey/public/:slug',
        element : <SurveyPublicView />
    }
])

export default router;