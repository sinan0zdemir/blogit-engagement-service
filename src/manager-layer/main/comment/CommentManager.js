const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const EngagementServiceManager = require("../../service-manager/EngagementServiceManager");

/* Base Class For the Crud Routes Of DbObject Comment */
class CommentManager extends EngagementServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "comment";
    this.modelName = "Comment";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = CommentManager;
