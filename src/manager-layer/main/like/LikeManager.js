const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const EngagementServiceManager = require("../../service-manager/EngagementServiceManager");

/* Base Class For the Crud Routes Of DbObject Like */
class LikeManager extends EngagementServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "like";
    this.modelName = "Like";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = LikeManager;
