import { Suspense, use, useState } from "react"
import ButtonSection from "./Components/ButtonSection"
import Footer from "./Components/Footer"
import MainSection from "./Components/MainSection"
import Navbar from "./Components/Navbar"
import CartSection from "./Components/CartSection"


const fetchdata = async() =>{
  const res = await fetch("data.json")
  return res.json();
}

const fetchPromise = fetchdata();

function App() {
  
    
const [handleToggleBtn, sethandleToggleBtn] = useState("All")
const initialData = use(fetchPromise)
     const [data, setData] = useState(initialData);

const filterData = handleToggleBtn == "All"? data : data.filter(element=> element.status == handleToggleBtn);


  return (
    <>
      <Navbar></Navbar>

      <MainSection fetchPromise={fetchPromise}></MainSection>

      <ButtonSection handleToggleBtn={handleToggleBtn} sethandleToggleBtn={sethandleToggleBtn}></ButtonSection>

      <Suspense fallback={<h2 className="text-3xl font-bold text-center p-5">Loading....</h2>}>

      <CartSection setData={setData} data={data} filterData={filterData} fetchPromise={fetchPromise}></CartSection>

      </Suspense>

      <Footer></Footer>
    </>
  )
}

export default App
