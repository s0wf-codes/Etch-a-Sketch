const container = document.querySelector(".main_container");
buildGrid (16);

function buildGrid (dimension){
    for (let i = 0; i < dimension; i++)
    {
        const main_div = document.createElement("div");
        main_div.classList.add("container");

        for (let j = 0; j < dimension; j++)
        {
            const sub_div = document.createElement("div");
            sub_div.classList.add("cell");
            main_div.appendChild(sub_div);
            sub_div.addEventListener("mouseenter", () => {
            sub_div.classList.toggle("cell-on-hover");
            });
            sub_div.addEventListener("mouseleave", () => {
                sub_div.classList.toggle("cell-on-hover");
            });
        }

        container.appendChild(main_div);
    }
}


const btn = document.querySelector("#btn");
btn.addEventListener("click", () => {
    let grid_size = prompt("Please enter the number of suqares per side");
    if (grid_size === "" || grid_size === "0") {
        alert("ok! we made it 16x16 as a default for you!");
        grid_size = 16;
    } else if (Number(grid_size) > 100) {
        alert("oops! that's too big, maximum is 100. We made it 100x100 as a default for you!");
        grid_size = 100;
    } else if (isNaN(Number(grid_size))) {
        alert("oops! that's not a number. We made it 16 x 16 as a default for you!");
        grid_size = 16;
    }
    const original_grid = document.querySelectorAll(".container");
    for (let k = 0; k < original_grid.length; k++) {
        container.removeChild(original_grid[k]);
    }
buildGrid (grid_size);
});