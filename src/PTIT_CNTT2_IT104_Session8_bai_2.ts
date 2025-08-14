let isGreeting: boolean = true;

if (isGreeting) {
  console.log("Xin chào");
} else {
  console.log("Tạm biệt");
}

function greet<T extends boolean>(flag: T): void {
  if (flag) {
    console.log("Xin chào");
  } else {
    console.log("Tạm biệt");
  }
}

greet(true);
greet(false);
