const enterpriseService =
  require(
    "../services/enterpriseService"
  );

// CREATE ORGANIZATION
exports.createOrganization =
  async (req, res) => {

    try {

      const result =
        await enterpriseService
          .createOrganization(
            req.body
          );

      res.json({

        success: true,

        data: result.data

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message: error.message

      });

    }

};

// GET ORGANIZATIONS
exports.getOrganizations =
  async (req, res) => {

    try {

      const result =
        await enterpriseService
          .getOrganizations();

      res.json({

        success: true,

        data: result.data

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message: error.message

      });

    }

};

// ADD TEACHER
exports.addTeacher =
  async (req, res) => {

    try {

      const result =
        await enterpriseService
          .addTeacher(
            req.body
          );

      res.json({

        success: true,

        data: result.data

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message: error.message

      });

    }

};

// ADD STUDENT
exports.addStudent =
  async (req, res) => {

    try {

      const result =
        await enterpriseService
          .addStudent(
            req.body
          );

      res.json({

        success: true,

        data: result.data

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message: error.message

      });

    }

};

// ADD SUBSCRIPTION
exports.addSubscription =
  async (req, res) => {

    try {

      const result =
        await enterpriseService
          .addSubscription(
            req.body
          );

      res.json({

        success: true,

        data: result.data

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message: error.message

      });

    }

};

// GET SUBSCRIPTIONS
exports.getSubscriptions =
  async (req, res) => {

    try {

      const result =
        await enterpriseService
          .getSubscriptions();

      res.json({

        success: true,

        data: result.data

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message: error.message

      });

    }

};