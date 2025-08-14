const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const EngagementServiceManager = require("../../service-manager/EngagementServiceManager");

/* Base Class For the Crud Routes Of DbObject Bookmark */
class BookmarkManager extends EngagementServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "bookmark";
    this.modelName = "Bookmark";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = BookmarkManager;
