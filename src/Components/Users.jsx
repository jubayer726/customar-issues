import React from 'react';

const users = ({users, data, setData}) => {
    

    const handleCardStatus = () =>{
        const clickData = data.find((element)=> element.ticketId == users.ticketId);

            if(clickData.status == "Pending"){
                clickData.status = "Submitted";
            }else if(clickData.status == "Submitted"){
                clickData.status ="Reviewed";
            };


        const restData = data.filter(element=>element.ticketId !=users.ticketId);
        setData([clickData, ...restData])
}

    return (
            <div onClick={handleCardStatus} className='bg-green-100 p-5 rounded-xl shadow-xl}'>
                <div>
                    <img className='w-[100px] rounded-full' src={users.userImg} alt="users Photo" />
                </div>
                <h2 className='text-xl font-semibold'>{users.requestedBy}</h2>
                <div className='flex justify-between items-center'>
                    <div><h2 className='text-l font-bold'>{users.subject}</h2></div>
                    <div>
                        <button className={`px-3 py-1 rounded-xl m-2 ${users.priority == "High"? "text-red-500 bg-red-100": users.priority == "Medium"? "text-yellow-500 bg-yellow-100": "text-green-400 bg-green-200"}`}> {users.priority} </button>

                        <button className={`px-3 py-1 rounded-xl m-2 ${users.status == "Pending"? "text-red-500 bg-red-100": users.status == "Submitted"? "text-yellow-500 bg-yellow-100": "text-green-400 bg-green-200"}`}>{users.status}</button>
                    </div>
                </div>
                <h2>{users.description}</h2>
            </div>
        
    );
};

export default users;