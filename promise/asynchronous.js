// what is synchronous:=when the process is exucuting one by one this manner is known as the synchronous manner
// what is asynchronous:=to acheive the parallel execution of the threads we use asynch keyword , to achive asynchronous manner of the program

async function load() {
 try {
    const response= await fetch("https://fakestoreapi.com/products/")
    // console.log(response);
    if(!response.ok){
        console.log(`something went Wrong ${response.status} `);   
    }
    const data= await response.json()
    console.log(data);
    
 } catch (error) {
    console.error(`something wnt wrong`);
    
 }
}
load()