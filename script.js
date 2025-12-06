function setTheme(){
    if(window.matchMedia("(prefers-color-scheme: dark)").matches){
        document.body.classList.add("dark");
        document.body.classList.remove("light");
    } else {
        document.body.classList.add("light");
        document.body.classList.remove("dark");
    }
}
setTheme();

let initialTheme = localStorage.getItem("Theme");

if(initialTheme) {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(initialTheme);
}

let btn = document.querySelector("button");
btn.addEventListener("click", function(){
    if(document.body.classList.contains("light")){
        document.body.classList.add("dark");
        document.body.classList.remove("light");
        localStorage.setItem("Theme", "dark");
    } else {
        document.body.classList.add("light");
        document.body.classList.remove("dark");
        localStorage.setItem("Theme", "light");
    }
})

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function(){
    if(!initialTheme){
        setTheme();
    }
})