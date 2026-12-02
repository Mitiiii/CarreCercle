console.log("ready");

let zIndexValue1 = 0;
let zIndexValue2 = 0;
let clickable = true;
const $boxes = document.querySelectorAll(".moveable");
const $shapes = document.querySelectorAll(".shapes");
$shapes.forEach(($shape) => {
    $shape.addEventListener("click", (e) => {
        $box = $shape.parentNode;
        if(clickable == true){
            if ($box.classList.contains("up")) {
            if ($box.classList.contains("moveDown")) {
                $box.classList.remove("moveDown");
                clickable = false;
                setTimeout(() => {
                    $box.style.zIndex = zIndexValue1;
                    clickable = true;
                }, 500);
            } else {
                $box.classList.add("moveDown");
                zIndexValue2 +=1;
                $box.style.zIndex = zIndexValue2;
            }
        } else {
            if ($box.classList.contains("moveUp")) {
                $box.classList.remove("moveUp");
                clickable = false;
                setTimeout(() => {
                    $box.style.zIndex = zIndexValue1;
                    clickable = true;
                }, 500);
            } else {
                $box.classList.add("moveUp");
                zIndexValue2 +=1;
                $box.style.zIndex = zIndexValue2;
            }
        }
        } else { console.log("wait"); }
    });
});