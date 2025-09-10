let table=document.querySelector("table");
const deleteText =document.querySelector(".delete");
let output= document.querySelector(".textarea");
let td= document.querySelectorAll("td");
Object.assign(table.style,{
    borderSpacing:"20px",
    width:"100vw",
    borderCollapse: "separate",
});
output.style.width="100vw";
output.style.height="10vh";
td.forEach(td=>{
Object.assign(td.style,{
    backgroundColor:"#007bff",
    color:"white",
    borderRadius:"5px",
    textAlign:"center",
    width:"5vw",
    height: "20vh",
    boxShadow:"5px #00bfff",
    transition: "boxShadow 0.3s ease", 
});});
deleteText.style.backgroundColor="brown";
td.forEach(td=>{
    if(!td.classList.contains("delete")){
        td.addEventListener("click",()=>{
    output.value+=td.textContent;});
}else{
 td.addEventListener("click",()=>{
    output.value="";
});}});