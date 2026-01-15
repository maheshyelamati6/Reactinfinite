import React,{useState,useEffect} from 'react';
import './App.css';


const FetchData = () => {


    const apiKey=process.env.REACT_APP_API_URL;

    const[data,setData]=useState([]);
    const[searchitem,setSearchitem]=useState('');
    const[page,Setpage]=useState(1);
   
    
    
        const fetchdata= async(page)=>{

            try{

                const response= await fetch(`https://jsonplaceholder.typicode.com/posts?page=${page}`);
                const jsondata= await response.json();
                setData((prev)=>[...prev,...jsondata]);
                
            }


            catch(err){
            console.log("Error fetching data",err);
        }

        }
       

useEffect(()=>{
fetchdata();
},[page])

 const HandleInfinitescroll=async()=>{

    console.log("scrollHeight"+document.documentElement.scrollHeight);
    console.log("innerheight"+window.innerHeight);
    console.log("scrollTop"+document.documentElement.scrollTop);


    try{

       if( window.innerHeight + document.documentElement.scrollTop + 1>= document.documentElement.scrollHeight){

        Setpage((prevpage)=>prevpage+1);
       }
    }

    catch(err){
        console.log(err);
    }

 }


useEffect(()=>{

    window.addEventListener('scroll',HandleInfinitescroll);
    return ()=>window.removeEventListener('scroll',HandleInfinitescroll);
},[]);



  return (

<div className='App'>
 

    <h1> Get Data From Website</h1>
    <h4> Websites URL: {apiKey} </h4>

     <h1> Get Data From Server</h1> 

<input type="text" placeholder='Search...' value={searchitem} onChange={(e)=>setSearchitem(e.target.value)} />

    <table className='tablesection'>

        <thead>
            <tr>
                <th>S.No</th>
                <th>User ID</th>
                <th>ID</th>
                <th>Title</th>
                <th>Desc</th>
                 
            </tr>
        </thead>

        <tbody>
            {
               data.filter((item)=>{
                    return searchitem.toLowerCase()===" "?item:item.title.toLowerCase().includes(searchitem)
                }).map((item,index)=>(
                        <tr key={index}>
                        <td>{index+1}</td>
                        <td>{item.userId}</td>
                        <td>{item.id}</td>
                        <td>{item.title}</td>
                        <td>{item.body}</td>
                         
                    </tr>
                )) 
}
        </tbody>
    </table>

   </div> 
)}

export default FetchData