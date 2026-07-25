const getSet = {
    _email: "example@gmail.com",
    _password: "p@1234",

    get email() {
        return this._email.toUpperCase();
    },
    set email(value) {
        this._email = value;
    },
    get password() {
        return this._password.toUpperCase();
    },
    set email(value) {
        this._password = value;
    }
}
const obj = Object.create(getSet);
console.log(obj.password);