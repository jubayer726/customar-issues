import React, { use } from 'react';
import Users from './users';

const CartSection = ({fetchPromise, filterData, data, setData}) => {

    const initialData = use(fetchPromise)
    // console.log(initialData);
    return (
        <div className='max-w-[1280px] mx-auto py-12 grid grid-cols-3 gap-5'>
            {
                filterData.map(users=><Users setData={setData} data={data} key={users.ticketId} users={users}></Users>)
            }
        </div>
    );
};

export default CartSection;