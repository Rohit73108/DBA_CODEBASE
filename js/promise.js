let url='https://fakestoreapi.com/products';

let fetchData=new Promise((resolve , reject)=>{
    fetch(url)
              .then((response)=>{
                if(response.ok){
                    return response.json();
                }reject(`failed with ${response.status}`)
              })
              .then((data)=>{
                resolve(data)
                
              }).catch((error)=>{
                console.error("error ayi h kux")
              })
})
fetchData
         .then((data)=>{
            // console.log(data);
            console.log(data[1]);
            // console.log(data.title);
            
         }).catch((error)=>{
            console.log("error");
            
         })