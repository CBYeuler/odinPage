const content = document.getElementById("content");


export function loadHome(){
    content.replaceChildren()
    const header = document.createElement("h1");
    const par = document.createElement("p");
    header.textContent = "Welcome To Our Restourant!";
    par.textContent = "lorem";
    content.appendChild(header);
    content.appendChild(par);
};

