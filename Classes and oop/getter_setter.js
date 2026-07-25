// class User {
//     constructor(name, email, password) {
//         this._name = name;
//         this._email = email;
//         this._password = password;

//     }
//     get name() {
//         let str = this._name.charAt(0).toUpperCase() + this._name.slice(1);
//         return str;
//     }
//     set name(value) {
//         this._name = value;
//     }
//     get email() {
//         return this._email.toLowerCase();
//     }
//     set email(value) {
//         this._email = value;
//     }
// }
// let check = new User("priyanshu", "vashist@gmail.com", "p@123456")
// console.log(`${check.name} and ${check.email}`);


// get and set with function
// function User(name, email) {
//     this._name = name;
//     this._email = email;
//     Object.defineProperty(this, "name", {
//         get: function() {
//             return this._name = name;
//         },
//         set: function(value) {
//             this._name = value;
//         }
//     })
//     Object.defineProperty(this, "email", {
//         get: function() {
//             return this._email = email;
//         },
//         set: function(value) {
//             this._email = value;
//         }
//     })
// }


// get and set with object
// const check = new User("Priyanshu", "example@gmail.com");
// console.log(check.email);

// const getSet = {
//     _email: "example@gmail.com",
//     _password: "p@1234",

//     get email() {
//         return this._email.toUpperCase();
//     },
//     set email(value) {
//         this._email = value;
//     }
// }
// const obj = Object.create(getSet);
// console.log(obj.email);