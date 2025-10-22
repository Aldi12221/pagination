
import React,{useState,useEffect} from 'react'
import Card from './componen/productCard'



function dashboard() {
    const [products , setProducts]= useState([])
    const [page , setpage]= useState(1)
   

    async function fetchProduct(){
        try{
            const res = await fetch(`http://127.0.0.1:8000/api/product?page=${page}`)
            const data = await res.json()
            setProducts(data)

        }catch(err){
            console.log(err);

        }

    }
    function prevPage (){
        if(page === 1){
            alert("sudah di halaman awal")

        }else{
            setpage(page - 1)
        window.scrollTo({
        top: 0,
        behavior: 'smooth' 
    });
        }
        
    }
    function nextPage (){
        if(page === products.meta.last_page){
            alert("sudah di halaman terakhir")

        }else{
            setpage(page + 1)
        window.scrollTo({
        top: 0,
        behavior: 'smooth' 
         });

        }




        
    }


   

useEffect(()=> {

    fetchProduct()
    

},[page])


  return (
    <div>
        ini dashboard user
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <Card  data={products} />
        </div>
        <div className="flex justify-center space-x-4 my-4">
        <button onClick={prevPage} >prev</button>
        <span>Page {page}</span>
        <button onClick={nextPage}>next</button>
        </div>
        
      
    </div>
  )
}

export default dashboard
