const content = document.getElementById("content");


export function menuLoad() {
    content.replaceChildren();
    const para = document.createElement("p");
    const link = document.createElement("a");
    para.textContent = "Here is the Link to our Menu";
    link.textContent = "Click Here!";
    link.setAttribute('href', 'https://www.theodinproject.com/paths/full-stack-javascript');
    content.appendChild(para)
    content.appendChild(link)
};

