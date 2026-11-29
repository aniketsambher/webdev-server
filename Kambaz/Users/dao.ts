import { v4 as uuidv4 } from "uuid";
export default function UsersDao(db) {
  const findAllUsers = () => db.users;
  const findUserById = (userId) =>
    db.users.find((user) => user._id === userId);
  const findUserByUsername = (username) =>
    db.users.find((user) => user.username === username);
  const findUserByCredentials = (username, password) =>
    db.users.find(
      (user) => user.username === username && user.password === password,
    );
  const findUsersForCourse = (courseId) =>
    db.users.filter((user) =>
      db.enrollments.some(
        (enrollment) =>
          enrollment.user === user._id && enrollment.course === courseId,
      ),
    );
  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    db.users = [...db.users, newUser];
    return newUser;
  };
  const updateUser = (userId, userUpdates) => {
    db.users = db.users.map((u) =>
      u._id === userId ? { ...u, ...userUpdates, _id: userId } : u,
    );
    return findUserById(userId);
  };
  const deleteUser = (userId) => {
    db.users = db.users.filter((u) => u._id !== userId);
    db.enrollments = db.enrollments.filter(
      (enrollment) => enrollment.user !== userId,
    );
  };
  return {
    findAllUsers,
    findUserById,
    findUserByUsername,
    findUserByCredentials,
    findUsersForCourse,
    createUser,
    updateUser,
    deleteUser,
  };
}
