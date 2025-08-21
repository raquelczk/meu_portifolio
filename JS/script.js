function toggleMode() {
    const html = document.documentElement;
    html.classList.toggle("light");

    const img = document.querySelector("#Profile img");

    if(html.classList.contains("light")) {
        img.setAttribute("src", "../img/foto.portifólio-claro.jpg");
    } else {
        img.setAttribute("src", "../img/foto.portifólio-escuro.jpg");
    }
}