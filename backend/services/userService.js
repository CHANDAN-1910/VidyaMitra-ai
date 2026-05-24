const userRepo =
  require("../repositories/userRepo");

const createUser = async (data) => {

  return await userRepo.createUser(data);

};

const getUser = async (email) => {

  return await userRepo.getUser(email);

};

module.exports = {
  createUser,
  getUser
};