function User(name, email) {
    this._name = name;
    this._email = email;
    Object.defineProperty(this, "name", {
        get: function() {
            return this._name = name;
        },
        set: function(value) {
            this._name = value;
        }
    })
    Object.defineProperty(this, "email", {
        get: function() {
            return this._email = email;
        },
        set: function(value) {
            this._email = value;
        }
    })

}
const check = new User("Priyanshu", "example@gmail.com");
console.log(check.email);