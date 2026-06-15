function calculateCartPrice(num) {
  return num;
}
// console.log(calculateCartPrice(200));
function CartPrice(...num) {
  return num;
}
// using rest(...)operator
// console.log(CartPrice(200, 300, 400, 500));

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// ********************************Pehla Tareeka (Obejct)*********************************

const user = {
  username: "Jayant",
  price: 599,
  piece: 2,
};

function newUser(anyObject) {
  console.log(
    `Username is ${anyObject.username} and price is ${anyObject.price} and piece is ${anyObject.piece} `,
  );
}
// newUser(user);

// ******************************** Dusra Tareeka******************************

function anotherUser(newObject) {
  console.log(
    `Username is ${newObject.username} and price is ${newObject.price} and piece is ${newObject.piece}`,
  );
}
// anotherUser({
//   username: "jayant",
//   price: 599,
//   piece: 2,
// });

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// **************************pehla tareeka(Aray)********************************

const newArray = [100, 200, 300, 400, 500, 600];

function array(anyArray) {
  return anyArray[2];
}
// console.log(array(newArray));

// **************************Dusra tareeka(Aray)********************************

function newArray(array) {
  return array[3];
}

// console.log(newArray([100, 200, 300, 400, 500, 600, 700]));
