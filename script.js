function getDatas(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
            resolve("done")
        },2000)
    })
}
async function display(){
    console.log("start")
    let name=await getDatas()
    console.log(name)
    console.log("end")
}
display()
