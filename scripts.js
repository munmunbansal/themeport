// document.addEventListener("mousemove", (event) => {
//     const body = document.querySelector('body');
//     const { clientX: x, clientY: y } = event;
//     const windowWidth = window.innerWidth;
//     const windowHeight = window.innerHeight;

//     const red = Math.round((x / windowWidth) * 255);
//     const green = Math.round((y / windowHeight) * 255);
//     const blue = 255 - Math.round(((x + y) / (windowWidth + windowHeight)) * 255);

//     body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
// });

document.addEventListener("mousemove", (event) => {
    const body = document.querySelector('body');
    const { clientX: x, clientY: y } = event;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const red = Math.round((x / windowWidth) * 255);
    const green = Math.round((y / windowHeight) * 255);
    const blue = 255 - Math.round(((x + y) / (windowWidth + windowHeight)) * 255);

    body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
});
