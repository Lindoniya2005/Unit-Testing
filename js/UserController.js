class UserController {
  constructor() {
    this.users = [];
  }

  add(user) {
    this.users.push(user);
    return user;
  }

  remove(id) {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }

  findByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  findById(id) {
    return this.users.find(user => user.id === id);
  }
}

module.exports = UserController;
