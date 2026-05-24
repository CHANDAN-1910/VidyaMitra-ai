const investorService =
  require(
    "../services/investorService"
  );

// CREATE METRICS
exports.createMetrics =
  async (req, res) => {

    try {

      const result =
        await investorService
          .createMetrics(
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

// GET METRICS
exports.getMetrics =
  async (req, res) => {

    try {

      const result =
        await investorService
          .getMetrics();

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

// ADD REVENUE
exports.addRevenue =
  async (req, res) => {

    try {

      const result =
        await investorService
          .addRevenue(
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

// GET REVENUE
exports.getRevenue =
  async (req, res) => {

    try {

      const result =
        await investorService
          .getRevenue();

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

// CREATE UPDATE
exports.createUpdate =
  async (req, res) => {

    try {

      const result =
        await investorService
          .createUpdate(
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

// GET UPDATES
exports.getUpdates =
  async (req, res) => {

    try {

      const result =
        await investorService
          .getUpdates();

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