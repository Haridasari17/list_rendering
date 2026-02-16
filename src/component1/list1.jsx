function List1(){
    const products =[
        {id:1, name:"Hari"},
        {id:2, name:"prakash"},
        {id:3, name:"siva ram"}
    ]
    return(
    <>
        {products.map((items,index)=>(
            <h1 key={items.id}>{items.name}<br></br>{items.id}</h1>
            
        ))

       }
    </>
    )
}
export default List1;   