let a = Number(prompt("a"));
let b = Number(prompt("b"));
let c = Number(prompt("c"));

if(a>b && a>c){
    console.log("a is grater");
}
else{
    if(b>a && b>c){
        console.log("b is grater");
    }
    else{
        if(c>a && c>b){
            console.log("c is grater");
        }
    }
}

