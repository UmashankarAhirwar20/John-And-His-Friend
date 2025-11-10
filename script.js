/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map((item) => {
    if (item.profession === "developer") {
      console.log(
        `id : ${item.id}, name : ${item.name}, age : ${item.age}, profession : ${item.profession}`
      );
    }
  });
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((item) => {
    if (item.profession === "developer") {
      console.log(
        `id : ${item.id}, name : ${item.name}, age : ${item.age}, profession : ${item.profession}`
      );
    }
  });
}

function addData() {
  //Write your code here, just console.log
  let newEmp = { id: 4, name: "Clark", age: "21", profession: "admin" };
  arr.push(newEmp);
  arr.forEach((item) => {
    console.log(
      `id : ${item.id}, name : ${item.name}, age : ${item.age}, profession : ${item.profession}`
    );
  });
}

function removeAdmin() {
  //Write your code here, just console.log
  let filtered = arr.filter((emp) => emp.profession !== "admin");
  filtered.forEach((item) => {
    console.log(
      `id : ${item.id}, name : ${item.name}, age : ${item.age}, profession : ${item.profession}`
    );
  });
}

function concatenateArray() {
  //Write your code here, just console.log
  const newArr = [
    { id: 5, name: "alice", age: "22", profession: "admin" },
    { id: 6, name: "rohan", age: "24", profession: "developer" },
    { id: 7, name: "ritesh", age: "22", profession: "CA" },
  ];

  let combined = arr.concat(newArr);
  combined.forEach((item) => {
    console.log(
      `id : ${item.id}, name : ${item.name}, age : ${item.age}, profession : ${item.profession}`
    );
  });
}
