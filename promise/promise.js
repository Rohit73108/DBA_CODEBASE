let url="https://fakestoreapi.com/products/";

let promise=new Promise((resolve , reject)=>{
    fetch(url)
             .then((response)=>{
                if(response.ok){
                    return response.json()
                }reject((error)=>{
                    console.log("something went wrong");                   
                })         
              }).then((data) => {
                    console.log(data[19].title);
                    // console.log(data.title);
                    data.map((value) => {
                        // console.log(value.title);
                        if(value.id===14){
                            console.log(value.title);
                            
                        }                      
                    })
                   
                })
})
// let arr2=[1,2,3,4,5,6,7]

// console.log(arr2);
// console.log(arr[0]);

// let arr=[{name: "x", id:20},4,6,7,9]
// console.log(arr[0].name);
