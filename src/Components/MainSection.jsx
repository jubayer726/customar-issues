import { use, useState } from "react";

const MainSection = ({fetchPromise}) => {
    const initialData = use(fetchPromise)
       
    const [data, setData] = useState(initialData)

    const pendingData = data.filter((element) => element.status == "Pending");
    const submittedData = data.filter((element) => element.status == "Submitted");
    const reviewedData = data.filter((element) => element.status == "Reviewed");

      


     return (
        <div className='max-w-[1280px] mx-auto grid grid-cols-3 gap-6 py-12'>
            <div className='min-h-[250px] bg-gray-500 text-white font-bold text-3xl flex flex-col justify-center items-center rounded-2xl'>
                <h2>Pending</h2>
                <h3>{pendingData.length}</h3>
            </div>

            <div className='min-h-[250px] bg-fuchsia-500 text-white font-bold text-3xl flex flex-col justify-center items-center rounded-2xl'>
                <h2>Submitted</h2>
                <h3>{submittedData.length}</h3>
            </div>

            <div className='min-h-[250px] bg-green-500 text-white font-bold text-3xl flex flex-col justify-center items-center rounded-2xl'>
                <h2>Reviewed</h2>
                <h3>{reviewedData.length}</h3>
            </div>
            
        </div>
    );
};

export default MainSection;