const content = document.getElementById("content")

export function loadAbout(){
    content.replaceChildren();
    const para = document.createElement('p');
    const header = document.createElement('h3');
    header.textContent = "Here Is Our Contact Info"
    para.textContent = "+90 xxx xxx xxxx"
    content.appendChild(header);
    content.appendChild(para);
};

