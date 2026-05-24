const stateService =
  require(
    "../services/stateService"
  );

// CREATE STATE
exports.createState =
  async (req, res) => {

    try {

      const result =
        await stateService
          .createState(req.body);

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

// GET STATES
exports.getStates =
  async (req, res) => {

    try {

      const result =
        await stateService
          .getStates();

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

// CREATE SUBJECT
exports.createSubject =
  async (req, res) => {

    try {

      const result =
        await stateService
          .createSubject(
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

// CREATE CHAPTER
exports.createChapter =
  async (req, res) => {

    try {

      const result =
        await stateService
          .createChapter(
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