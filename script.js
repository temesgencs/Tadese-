// Dark/Light Mode
function toggleMode() {
    document.body.classList.toggle("dark-mode");
}

// Typing Animation
const text=["Frontend Developer","Office IT Support","Problem Solver"];
let i=0,j=0,current="",isDeleting=false;
function type(){
    current=text[i];
    document.getElementById("typing").innerHTML=(isDeleting?current.substring(0,j--):current.substring(0,j++))+"|";
    if(!isDeleting&&j===current.length){setTimeout(()=>isDeleting=true,1000);}
    else if(isDeleting&&j===0){isDeleting=false;i=(i+1)%text.length;}
    setTimeout(type,isDeleting?50:120);
}
type();
