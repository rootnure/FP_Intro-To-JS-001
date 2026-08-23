// JS Scope --> Global Scope --> Local Scope --> Function Scope --> Block Scope
{
    let name;
}

function setName() {
    name = "Sadaf Aaraf";
}
setName();

console.log(name);