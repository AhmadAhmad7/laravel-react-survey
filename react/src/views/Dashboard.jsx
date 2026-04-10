import { useEffect, useState } from "react";
import axiosClient from "../axios.js";
import { EyeIcon, PencilIcon } from "@heroicons/react/24/outline";
import DashboardCard from "../component/DashboardCard.jsx";
import HeaderPage from "../component/HeaderPage.jsx";
import TButton from "../core/TButton.jsx";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    totalSurveys: 0,
    totalAnswers: 0,
    latestSurvey: null,
    latestAnswers: []
  });

  useEffect(() => {
    setLoading(true);
    axiosClient
      .get(`/dashboard`)
      .then((res) => {
        console.log('Dashboard data:', res.data); // Debug
        setLoading(false);
        setData(res.data);
        return res;
      })
      .catch((error) => {
        console.error('Dashboard error:', error);
        setLoading(false);
        return error;
      });
  }, []);

  return (
    <HeaderPage title="Dashboard">
      {loading && <div className="flex justify-center">Loading...</div>}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-gray-700">
          
          <DashboardCard
            title="Total Surveys"
            className="order-1 lg:order-2"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="text-8xl pb-4 font-semibold flex-1 flex items-center justify-center">
              {data.totalSurveys || 0}
            </div>
          </DashboardCard>
          
          <DashboardCard
            title="Total Answers"
            className="order-2 lg:order-4"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="text-8xl pb-4 font-semibold flex-1 flex items-center justify-center">
              {data.totalAnswers || 0}
            </div>
          </DashboardCard>
          
          <DashboardCard
            title="Latest Survey"
            className="order-3 lg:order-1 row-span-2"
            style={{ animationDelay: '0.2s' }}
          >
            {data.latestSurvey && (
              <div>
                {data.latestSurvey.image_url && (
                  <img
                    src={data.latestSurvey.image_url}
                    className="w-[240px] mx-auto"
                    alt={data.latestSurvey.title}
                  />
                )}
                <h3 className="font-bold text-xl mb-3">
                  {data.latestSurvey.title}
                </h3>
                <div className="flex justify-between text-sm mb-1">
                  <div>Create Date:</div>
                  <div>{data.latestSurvey.created_at}</div>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <div>Expire Date:</div>
                  <div>{data.latestSurvey.expire_date || 'No expiry'}</div>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <div>Status:</div>
                  <div>{data.latestSurvey.status ? "Active" : "Draft"}</div>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <div>Questions:</div>
                  <div>{data.latestSurvey.questions || 0}</div>
                </div>
                <div className="flex justify-between text-sm mb-3">
                  <div>Answers:</div>
                  <div>{data.latestSurvey.answers || 0}</div>
                </div>
                <div className="flex justify-between">
                  <TButton to={`/surveys/${data.latestSurvey.id}`} link>
                    <PencilIcon className="w-5 h-5 mr-2" />
                    Edit Survey
                  </TButton>
                 
                </div>
              </div>
            )}
            {!data.latestSurvey && (
              <div className="text-gray-600 text-center py-16">
                You don't have surveys yet
              </div>
            )}
          </DashboardCard>
          
          <DashboardCard
            title="Latest Answers"
            className="order-4 lg:order-3 row-span-2"
            style={{ animationDelay: '0.3s' }}
          >
            {data.latestAnswers && data.latestAnswers.length > 0 ? (
              <div className="text-left">
                {data.latestAnswers.map((answer) => (
                  <div
                    key={answer.id}
                    className="block p-2 hover:bg-gray-100/90"
                  >
                    <div className="font-semibold">
                      {answer.survey?.title || 'Unknown Survey'}
                    </div>
                    <small>
                      Answer Made at:
                      <i className="font-semibold"> {answer.end_date}</i>
                    </small>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-gray-600 text-center py-16">
                You don't have answers yet
              </div>
            )}
          </DashboardCard>
        </div>
      )}
    </HeaderPage>
  );
}