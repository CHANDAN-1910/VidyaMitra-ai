function getPlanLimits(plan) {

  const plans = {

    basic: {
      maxStudents: 300,
      aiTutor: true,
      classroom: true,
      analytics: false,
      bulkUpload: false
    },

    pro: {
      maxStudents: 2000,
      aiTutor: true,
      classroom: true,
      analytics: true,
      bulkUpload: true
    },

    enterprise: {
      maxStudents: -1,
      aiTutor: true,
      classroom: true,
      analytics: true,
      bulkUpload: true
    }

  };

  return plans[plan];

}

module.exports = getPlanLimits;