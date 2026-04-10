import { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Outlet } from 'react-router-dom';
import { useStateContext } from '../contexts/ContextProvider';
import SearchFilter from '../component/SearchFilter';
import axiosClient from '../axios.js';
import Toast from '../component/Toast.jsx';

export default function DefaultLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(true); 
    
    const navigation = [
        { name: 'Dashboard', to: '/' },
        { name: 'Surveys', to: '/surveys' }
    ];

    const { currentUser, userToken, setCurrentUser, setUserToken } = useStateContext();
    const [counts, setCounts] = useState({
        dashboard: 0,
        surveys: 0
    });
    // Fetch user data from API when component mounts
    useEffect(() => {
        const fetchUser = async () => {
            if (!userToken) {
                setLoading(false);
                return;
            }
            
            try {
                const { data } = await axiosClient.get('/me');
                setCurrentUser(data);
            } catch (error) {
                console.error('Failed to fetch user:', error);
                if (error.response && error.response.status === 401) {
                    setUserToken(null);
                }
            } finally {
                setLoading(false);
            }
        };
        
        fetchUser();
    }, []); // Empty dependency array - runs once on mount


    useEffect(() => {
    const fetchCounts = async () => {
        if (!userToken) return;
        
        try {
            const { data } = await axiosClient.get('/dashboard');
            setCounts({
                dashboard: data.totalSurveys || 0,
                surveys: data.totalSurveys || 0
            });
        } catch (error) {
            console.error('Failed to fetch counts:', error);
        }
    };
    
    fetchCounts();
}, [userToken]);
    const logout = async (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        
        try {
            await axiosClient.post("/logout");
            setCurrentUser(null);
            setUserToken(null);
        } catch (error) {
            console.error('Logout error:', error);
            setCurrentUser(null);
            setUserToken(null);
        }
    };

    // Show loading state while fetching user data
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    // Check authentication
    if (!userToken) {
        return <Navigate to='/login' replace />;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Sidebar Toggle */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-gray-900 text-white"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar - Responsive */}
            <aside className={`
                w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col fixed h-full
                transition-transform duration-300 ease-in-out z-50
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Logo Area */}
                <div className="p-4 sm:p-6 border-b border-gray-700">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div>
                            <Link className="text-lg sm:text-xl font-bold" to={'/'}>AdminPanel</Link>
                        </div>
                    </div>
                </div>

                {/* User Profile - Fetched from API */}
                <div className="p-4 sm:p-6 border-b border-gray-700">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 p-0.5">
                            <div className="w-full h-full rounded-xl bg-gray-800 flex items-center justify-center">
                                <span className="text-base sm:text-lg font-bold text-white">
                                    {currentUser?.name?.split(' ').map(word => word[0]).join('') || 'U'}
                                </span>
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{currentUser?.name || 'User'}</p>
                            <p className="text-xs text-gray-400 truncate">{currentUser?.email || ''}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 p-3 sm:p-4 space-y-1 overflow-y-auto">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.to}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) => `
                                flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all duration-200
                                ${isActive
                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-600/30'
                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                }
                            `}
                        >
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            <span className="font-medium truncate">{item.name}</span>
                             {item.name === 'Surveys' && <span className="ml-auto bg-blue-500 text-xs px-2 py-1 rounded-full flex-shrink-0">{counts.surveys }</span>}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout Button */}
                <div className="p-3 sm:p-4 border-t border-gray-700">
                    <button 
                        onClick={logout} 
                        className="flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 w-full rounded-xl text-gray-300 hover:bg-red-600 hover:text-white transition-all duration-200"
                    >
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="lg:ml-72 min-h-screen">
                <SearchFilter />
                <div className="px-4 sm:px-8 pb-8 ">
                   
                    
                    <Outlet />

                  
                </div>
            </main>
        </div>
    );
}