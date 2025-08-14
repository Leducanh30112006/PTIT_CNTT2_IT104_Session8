"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let isGreeting = true;
if (isGreeting) {
    console.log("Xin chào");
}
else {
    console.log("Tạm biệt");
}
function greet(flag) {
    if (flag) {
        console.log("Xin chào");
    }
    else {
        console.log("Tạm biệt");
    }
}
greet(true);
greet(false);
