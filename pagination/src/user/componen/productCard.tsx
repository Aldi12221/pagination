

function productCard({data}:any) {

  return (
    <>
{data.data?.map((items:any)=>{
    return( 
        <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white m-4 transition transform hover:scale-105" key={items.id}>
            <img className="w-full h-48 object-cover" src='https://picsum.photos/id/870/200/300?grayscale&blur=2'  />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{items.name}</div>
        <p className="text-gray-700 text-base line-clamp-2">
          {items.description}
        </p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          Stock: {items.stock}
        </span>
        <span className="inline-block bg-green-100 rounded-full px-3 py-1 text-sm font-bold text-green-800 mr-2 mb-2">
          {items.price.toLocaleString('en-EN')}$
        </span>
      </div>
      <div className="px-6 pt-4 pb-4">
        
      </div>
    </div>
    )
    

})}
</>
    
  )
}

export default productCard
