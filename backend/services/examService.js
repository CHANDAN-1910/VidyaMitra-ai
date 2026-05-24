const examRepo =
  require("../repositories/examRepo");

const createExam = async (data) => {

  return await examRepo.createExam(data);

};

const getExams = async () => {

  return await examRepo.getExams();

};

module.exports = {
  createExam,
  getExams
};