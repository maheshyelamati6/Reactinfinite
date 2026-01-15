import React,{useState,useEffect} from 'react';
import FetchData from './Client/FetchData';
import  ClimbingBoxLoader  from "react-spinners/ClimbingBoxLoader";
import './App.css';

function App() {


  const [loading, setLoading] = useState(true);


   useEffect(()=>{
  setLoading(true);
  setTimeout(()=>{
  setLoading(false);
  },4000);
  },[]);

  return (
    <div className="app">
      
{ loading ? (
<ClimbingBoxLoader
     
        loading={loading}
        
        aria-label="Loading Spinner"
        data-testid="loader"
      />

):(

  <div>
   <FetchData/>
  </div>
)}


      
    </div>
  );
}

export default App;
