
const ButtonSection = ({handleToggleBtn, sethandleToggleBtn}) => {
            

            
    return (
        <div className='max-w-[1280px] mx-auto mt-8'>
            <div className='text-right'>
                <button onClick={()=>sethandleToggleBtn("All")} className={`toggle-btn rounded-l-xl ${handleToggleBtn ==="All" && "!bg-purple-500 !text-white"}`}>All</button>

                <button onClick={()=>sethandleToggleBtn("Pending")} className={`toggle-btn border-x-2 ${handleToggleBtn =="Pending" && "!bg-purple-500 !text-white"}`}>Pending</button>

                <button onClick={()=>sethandleToggleBtn("Submitted")} className={`toggle-btn border-r-2 ${handleToggleBtn =="Submitted" && "!bg-purple-500 !text-white"}`}>Submitted</button>

                <button onClick={()=>sethandleToggleBtn("Reviewed")} className={`toggle-btn rounded-r-xl ${handleToggleBtn =="Reviewed" && "!bg-purple-500 !text-white"}`}>Reviewed</button>
            </div>
        </div>
    );
};

export default ButtonSection;