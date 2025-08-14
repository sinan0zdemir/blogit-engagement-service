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
const { dbCreateReadinghistory } = require("dbLayer");

class CreateReadingHistoryManager extends ReadingHistoryManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createReadingHistory",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "readingHistory";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.userId = this.userId;
    jsonObj.articleId = this.articleId;
    jsonObj.lastReadAt = this.lastReadAt;
    jsonObj.readingSeconds = this.readingSeconds;
  }

  readRestParameters(request) {
    this.userId = request.session?.userId;
    this.articleId = request.body?.articleId;
    this.lastReadAt = request.body?.lastReadAt;
    this.readingSeconds = request.body?.readingSeconds;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.userId = request.session.userId;
    this.articleId = request.mcpParams.articleId;
    this.lastReadAt = request.mcpParams.lastReadAt;
    this.readingSeconds = request.mcpParams.readingSeconds;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.userId == null) {
      throw new BadRequestError("errMsg_userIdisRequired");
    }

    if (this.articleId == null) {
      throw new BadRequestError("errMsg_articleIdisRequired");
    }

    if (this.lastReadAt == null) {
      throw new BadRequestError("errMsg_lastReadAtisRequired");
    }

    // ID
    if (
      this.userId &&
      !isValidObjectId(this.userId) &&
      !isValidUUID(this.userId)
    ) {
      throw new BadRequestError("errMsg_userIdisNotAValidID");
    }

    // ID
    if (
      this.articleId &&
      !isValidObjectId(this.articleId) &&
      !isValidUUID(this.articleId)
    ) {
      throw new BadRequestError("errMsg_articleIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.readingHistory?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateReadinghistory function to create the readinghistory and return the result to the controller
    const readinghistory = await dbCreateReadinghistory(this);

    return readinghistory;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.readingHistoryId = this.id;
    if (!this.readingHistoryId) this.readingHistoryId = newUUID(false);

    const dataClause = {
      id: this.readingHistoryId,
      userId: this.userId,
      articleId: this.articleId,
      lastReadAt: this.lastReadAt,
      readingSeconds: this.readingSeconds,
    };

    return dataClause;
  }
}

module.exports = CreateReadingHistoryManager;
