import { createContext, useContext, useState } from "react";

const StateContext = createContext({
    currentUser: null,
    userToken: null,
    questionTypes: [],
    toast:{
        message : null,
        show:false , 
        type : '',  
    },
    setCurrentUser: () => {},
    setUserToken: () => {},
    surveys: [],
    setSurveys: () => {},
});

export default function ContextProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [questionTypes] = useState(['text', 'select', 'radio', 'checkbox', 'textarea']);
    const [userToken, _setUserToken] = useState(() => localStorage.getItem("TOKEN") || null);
    const [toast,setToast] = useState({message:'' ,show:false,type:''});

    const setUserToken = (token) => {
        if (token) {
            localStorage.setItem("TOKEN", token);
        } else {
            localStorage.removeItem("TOKEN");
            setCurrentUser(null);
        }
        _setUserToken(token);
    };

    // Temporary surveys data
    // const tmpSurveys = [
    //     {
    //         "id": 1,
    //         "image_url": "/images/img1.jpg",
    //         "title": "TheCodeholic YouTube channel",
    //         "slug": "thecodeholic-youtube-channel",
    //         "status": true,
    //         "description": "My name is Zura.<br>I am Web Developer with 9+ years of experience...",
    //         "created_at": "2022-01-07 13:23:41",
    //         "updated_at": "2022-01-18 16:34:19",
    //         "expire_date": "2022-01-23",
    //         "questions": []
    //     },
    //     {
    //         "id": 2,
    //         "image_url": "/images/img2.jpg",
    //         "title": "React",
    //         "slug": "react",
    //         "status": true,
    //         "description": "React makes it painless to create interactive UIs...",
    //         "created_at": "2022-01-07 08:50:40",
    //         "updated_at": "2022-01-07 13:37:37",
    //         "expire_date": "2022-02-01",
    //         "questions": []
    //     },
    //     {
    //         "id": 3,
    //         "image_url": "/images/img3.jpg",
    //         "title": "Laravel 9",
    //         "slug": "laravel-9",
    //         "status": true,
    //         "description": "Laravel is a web application framework...",
    //         "created_at": "2022-01-07 13:28:56",
    //         "updated_at": "2022-01-07 13:28:56",
    //         "expire_date": "2022-01-20",
    //         "questions": []
    //     },
    // ];
    
    // // Only declare surveys once
    // const [surveys, setSurveys] = useState(tmpSurveys);

    return (
        <StateContext.Provider value={{
            currentUser,
            setCurrentUser,
            userToken,
            setUserToken,
            questionTypes,
            toast,
            setToast
        }}>
            {children}
        </StateContext.Provider>
    );
}

export const useStateContext = () => useContext(StateContext);