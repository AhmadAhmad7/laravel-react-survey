import { useEffect, useState } from "react"
import { useStateContext } from "../contexts/ContextProvider"
import { v4 as uuidv4 } from "uuid";
import { PlusIcon, TrashIcon } from "@heroicons/react/24/solid";

export default function QuestionEditor({
    index=0,
    question,
    questionChange,
    addQuestion,
    deleteQuestion,
}) {
    const [model,setModel] =useState({...question});
    const {questionTypes} = useStateContext();
    useEffect(()=>{
        questionChange(model)
    },[model])

    const upperCaseFirst = (str) =>{
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    const shouldHaveOption= (type =null) =>{
        type = type || model.type;
        return ['select','radio','checkbox'].includes(type)
    }

    const onTypeChange = (ev)=>{
        const newModel ={
            ...model,
            type: ev.target.value,
        }
        // debugger;
        // console.log(model.type);
        
        if (!shouldHaveOption(model.type) && shouldHaveOption(ev.target.value)) {
        if (!model.data.options) {
            newModel.data = {
            options: [{ uuid: uuidv4(), text: "" }],
            };
        }
    }
    setModel(newModel);
  }
   const  addOption = () => {
    model.data.options.push({
      uuid: uuidv4(),
      text: "",
    });
    setModel({ ...model });
  }

     const  deleteOption = (op) => {
    model.data.options = model.data.options.filter(option => option.uuid != op.uuid)
    setModel({...model})
  }
  return (
    <>
     <div className="mt-6">
        <div className="flex justify-between mb-3 ">
          <h4>
            {index + 1}. {model.question}
          </h4>
            <div className="flex items-center">
                            <button  type="button"  className="  flex items-center  text-xs py-1 px-3  mr-2 rounded-sm text-white bg-gray-600 hover:bg-gray-700"
                            onClick={() => addQuestion(index+1)}
                            >
                            <PlusIcon className="w-4" />
                            Add Below 
                            </button>

              <button
                        type="button"
                        className=" flex items-center text-xs py-1 px-3 rounded-sm border border-transparent text-red-500  hover:border-red-600 font-semibold "
                        onClick={() => deleteQuestion(question)}
                        >
                        <TrashIcon className="w-4" />
                        Delete
            </button>
                </div>
          </div>

          <div className="flex gap-3 justify-between mb-3">
             <div className="flex-1">
                    <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-1">
                    Question
                </label>
            <input
              type="text"
                name="question"
                required
                id="question"
                value={model.question}
                onChange={(ev) => setModel({ ...model, question: ev.target.value })}
                className="peer block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-md transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="Enter your question"
            />
            </div>

             {/* Question Text */}

            {/* Question Type */}
            <div>
        <label htmlFor="questionType" className="block text-sm font-medium text-gray-700 mb-1">
            Question Type
        </label>
        <div className="relative">
            <select
                id="questionType"
                name="questionType"
            value={model.type}
            onChange={onTypeChange}
            className="block w-full appearance-none rounded-lg border border-gray-300 bg-white py-2.5 px-4 pr-10 text-sm shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
        >
            {questionTypes.map((type) => (
                <option value={type} key={type}>
                    {upperCaseFirst(type)}
                </option>
            ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
        </div>
    </div>
            </div>
          </div>
    </div>    

          <div className="mb-3">
    <label htmlFor="questionDescription" className="block text-sm font-medium text-gray-700 mb-1">
        Description <span className="text-xs text-gray-500">(Optional)</span>
    </label>
    <textarea
        name="questionDescription"
        id="questionDescription"
        rows="3"
        value={model.description || ""}
        onChange={(ev) => setModel({ ...model, description: ev.target.value })}
        className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-md transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none resize-y"
        placeholder="Add a description or help text for this question..."
    ></textarea>
     
     

      <div>
        {/* {JSON.stringify(shouldHaveOption())} */}
        {shouldHaveOption() && (
            <div>
                  <h4 className="text-sm font-semibold mb-1 flex justify-between items-center ">
                Options
                <button
                  onClick={addOption}
                  type="button"
                  className="flex items-center text-xs py-1 px-2 rounded-sm text-white bg-gray-600 hover:bg-gray-700"
                >
                  Add
                </button>
              </h4>
              {model.data.options.length === 0 && (
                <div className="text-xs text-gray-600 text-center py-3">
                  You don't have any options defined
                </div>
              )}

              {model.data.options.length > 0 && <div>
                {model.data.options.map((op,ind) => (
                     <div key={op.uuid} className="flex items-center mb-1">
                      <span className="w-6 text-sm">{ind + 1}.</span>
                      <input
                        type="text"
                        value={op.text}
                        onInput={(ev) => {
                          op.text = ev.target.value;
                          setModel({ ...model });
                        }}
                        className="w-full
                      rounded-sm
                      py-1
                      px-2
                      text-xs
                      border border-gray-300
                      focus:border-indigo-500"
                      />
                      <button
                        onClick={ev => deleteOption(op)}
                        type="button"
                        className="            h-6
                        w-6
                        rounded-full
                        flex
                        items-center
                        justify-center
                        border border-transparent
                        transition-colors
                        hover:border-red-100"
                      >
                        <TrashIcon className="w-3 h-3 text-red-500" />
                      </button>
                    </div>
                ))}

                </div>}
        </div>
        ) }
      </div>
</div>

  <hr className="border-1 border-gray-950 shadow-2xl"/>
    </>
  )
}
