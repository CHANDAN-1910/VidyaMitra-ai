const globalService =
  require(
    "../services/globalService"
  );

// CREATE COUNTRY
exports.createCountry =
  async (req, res) => {

    try {

      const result =
        await globalService
          .createCountry(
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

// GET COUNTRIES
exports.getCountries =
  async (req, res) => {

    try {

      const result =
        await globalService
          .getCountries();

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

// CREATE CURRICULUM
exports.createCurriculum =
  async (req, res) => {

    try {

      const result =
        await globalService
          .createCurriculum(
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

// GET CURRICULUMS
exports.getCurriculums =
  async (req, res) => {

    try {

      const result =
        await globalService
          .getCurriculums();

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
        await globalService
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

// GET ANALYTICS
exports.getAnalytics =
  async (req, res) => {

    try {

      const result =
        await globalService
          .getAnalytics();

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