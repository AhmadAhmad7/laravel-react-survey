// components/PaginationLinks.jsx
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { useState } from "react";

export default function PaginationLinks({ meta, onPageClick }) {
    const [loading, setLoading] = useState(false);
    const [activePage, setActivePage] = useState(null);

    if (!meta || meta.total === 0) {
        return null;
    }

    async function onClick(ev, link) {
        ev.preventDefault();
        
        // منع النقر إذا كان الرابط غير موجود أو نشط أو يوجد تحميل
        if (!link.url || link.active || loading) {
            return;
        }
        
        // تعيين حالة التحميل
        setLoading(true);
        setActivePage(link.label);
        
        // تأخير لمدة 300 مللي ثانية
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // تنفيذ تغيير الصفحة
        onPageClick(link);
        
        // إعادة تعيين حالة التحميل بعد التأخير
        setTimeout(() => {
            setLoading(false);
            setActivePage(null);
        }, 200);
    }

    const hasPrevious = meta.links?.[0]?.url !== null;
    const hasNext = meta.links?.[meta.links.length - 1]?.url !== null;
    
    const pageLinks = meta.links?.filter((link, index) => {
        return index !== 0 && index !== meta.links.length - 1;
    }) || [];

    return (
        <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 shadow-md mt-4 rounded-lg">
            {/* Mobile View */}
            <div className="flex flex-1 justify-between sm:hidden">
                {hasPrevious ? (
                    <button
                        onClick={ev => onClick(ev, meta.links[0])}
                        disabled={loading}
                        className={`
                            flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium 
                            transition-all duration-200
                            ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50 text-gray-700'}
                        `}
                    >
                        {loading && activePage === 'previous' ? (
                            <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <ChevronLeftIcon className="w-4 h-4" />
                        )}
                        Previous
                    </button>
                ) : (
                    <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-400 cursor-not-allowed">
                        <ChevronLeftIcon className="w-4 h-4" />
                        Previous
                    </div>
                )}
                
                <span className="text-sm text-gray-600 self-center">
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                    ) : (
                        `Page ${meta.current_page} of ${meta.last_page}`
                    )}
                </span>
                
                {hasNext ? (
                    <button
                        onClick={ev => onClick(ev, meta.links[meta.links.length - 1])}
                        disabled={loading}
                        className={`
                            flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium 
                            transition-all duration-200
                            ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50 text-gray-700'}
                        `}
                    >
                        Next
                        {loading && activePage === 'next' ? (
                            <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <ChevronRightIcon className="w-4 h-4" />
                        )}
                    </button>
                ) : (
                    <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-400 cursor-not-allowed">
                        Next
                        <ChevronRightIcon className="w-4 h-4" />
                    </div>
                )}
            </div>

            {/* Desktop View */}
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                
                <div>
                    <p className="text-sm text-gray-700">
                        Showing <span className="font-medium text-gray-900">{meta.from || 0}</span> to{" "}
                        <span className="font-medium text-gray-900">{meta.to || 0}</span> of{" "}
                        <span className="font-medium text-gray-900">{meta.total || 0}</span> results
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    {hasPrevious && (
                        <button
                            onClick={ev => onClick(ev, meta.links[0])}
                            disabled={loading}
                            className={`
                                flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium 
                                transition-all duration-200
                                ${loading 
                                    ? 'opacity-50 cursor-not-allowed' 
                                    : 'text-gray-700 hover:bg-gray-50'
                                }
                            `}
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                            Previous
                        </button>
                    )}

                    {/* Page Number */}
                    <div className="flex items-center gap-1">
                        {pageLinks.map((link, index) => {
                            const isActive = link.active;
                            const label = link.label.replace(/&laquo;|&raquo;/g, '').trim();
                            const isCurrentLoading = loading && activePage === label;
                            
                            if (label === '...') {
                                return (
                                    <span key={index} className="px-3 py-2 text-sm text-gray-500">
                                        ...
                                    </span>
                                );
                            }
                            
                            return (
                                <button
                                    key={index}
                                    onClick={ev => onClick(ev, link)}
                                    disabled={loading || isActive}
                                    className={`
                                        min-w-[36px] px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                                        ${isActive 
                                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md cursor-default' 
                                            : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                        }
                                        ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                                        ${isCurrentLoading ? 'relative' : ''}
                                    `}
                                >
                                    {isCurrentLoading ? (
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
                                    ) : (
                                        label
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Next Button */}
                    {hasNext && (
                        <button
                            onClick={ev => onClick(ev, meta.links[meta.links.length - 1])}
                            disabled={loading}
                            className={`
                                flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium 
                                transition-all duration-200
                                ${loading 
                                    ? 'opacity-50 cursor-not-allowed' 
                                    : 'text-gray-700 hover:bg-gray-50'
                                }
                            `}
                        >
                            Next
                            <ChevronRightIcon className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}