const ReadingHistoryManager = require("./ReadingHistoryManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbUpdateReadinghistory } = require("dbLayer");

class UpdateReadingHistoryManager extends ReadingHistoryManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateReadingHistory",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "readingHistory";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.readingHistoryId = this.readingHistoryId;
    jsonObj.lastReadAt = this.lastReadAt;
    jsonObj.readingSeconds = this.readingSeconds;
  }

  readRestParameters(request) {
    this.readingHistoryId = request.params?.readingHistoryId;
    this.lastReadAt = request.body?.lastReadAt;
    this.readingSeconds = request.body?.readingSeconds;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.readingHistoryId = request.mcpParams.readingHistoryId;
    this.lastReadAt = request.mcpParams.lastReadAt;
    this.readingSeconds = request.mcpParams.readingSeconds;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getReadingHistoryById } = require("dbLayer");
    this.readingHistory = await getReadingHistoryById(this.readingHistoryId);
    if (!this.readingHistory) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.readingHistoryId == null) {
      throw new BadRequestError("errMsg_readingHistoryIdisRequired");
    }

    // ID
    if (
      this.readingHistoryId &&
      !isValidObjectId(this.readingHistoryId) &&
      !isValidUUID(this.readingHistoryId)
    ) {
      throw new BadRequestError("errMsg_readingHistoryIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.readingHistory?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateReadinghistory function to update the readinghistory and return the result to the controller
    const readinghistory = await dbUpdateReadinghistory(this);

    return readinghistory;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.readingHistoryId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      lastReadAt: this.lastReadAt,
      readingSeconds: this.readingSeconds,
    };

    return dataClause;
  }
}

module.exports = UpdateReadingHistoryManager;
