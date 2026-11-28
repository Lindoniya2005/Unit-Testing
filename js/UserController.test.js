const UserController = require('./UserController');

describe('UserController', () => {
  let controller;

  beforeEach(() => {
    controller = new UserController();
    controller.add({ id: 1, name: 'John', email: 'john@gmail.com' });
    controller.add({ id: 2, name: 'David', email: 'david@gmail.com' });
  });

  test('adds a user', () => {
    const user = { id: 3, name: 'Peter', email: 'peter@gmail.com' };
    expect(controller.add(user)).toEqual(user);
    expect(controller.users).toHaveLength(3);
  });

  test('removes a user by ID', () => {
    expect(controller.remove(1)).toBe(true);
    expect(controller.findById(1)).toBeUndefined();
  });

  test('finds a user by email', () => {
    expect(controller.findByEmail('john@gmail.com')).toEqual({
      id: 1, name: 'John', email: 'john@gmail.com'
    });
  });

  test('returns undefined for an unknown email', () => {
    expect(controller.findByEmail('unknown@gmail.com')).toBeUndefined();
  });

  test('finds a user by ID', () => {
    expect(controller.findById(2)).toEqual({
      id: 2, name: 'David', email: 'david@gmail.com'
    });
  });

  test('returns undefined for an unknown ID', () => {
    expect(controller.findById(99)).toBeUndefined();
  });
});
