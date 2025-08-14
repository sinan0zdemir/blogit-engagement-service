const CommentManager = require("./CommentManager");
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
const { dbUpdateComment } = require("dbLayer");

class UpdateCommentManager extends CommentManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateComment",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "comment";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.commentId = this.commentId;
    jsonObj.content = this.content;
    jsonObj.isVisible = this.isVisible;
    jsonObj.moderationStatus = this.moderationStatus;
  }

  readRestParameters(request) {
    this.commentId = request.params?.commentId;
    this.content = request.body?.content;
    this.isVisible = request.body?.isVisible;
    this.moderationStatus = request.body?.moderationStatus;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.commentId = request.mcpParams.commentId;
    this.content = request.mcpParams.content;
    this.isVisible = request.mcpParams.isVisible;
    this.moderationStatus = request.mcpParams.moderationStatus;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getCommentById } = require("dbLayer");
    this.comment = await getCommentById(this.commentId);
    if (!this.comment) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.commentId == null) {
      throw new BadRequestError("errMsg_commentIdisRequired");
    }

    // ID
    if (
      this.commentId &&
      !isValidObjectId(this.commentId) &&
      !isValidUUID(this.commentId)
    ) {
      throw new BadRequestError("errMsg_commentIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.comment?.authorId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateComment function to update the comment and return the result to the controller
    const comment = await dbUpdateComment(this);

    return comment;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.commentId }, { isActive: true }] };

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
      content: this.content,
      isVisible: this.isVisible,
      moderationStatus: this.moderationStatus,
    };

    return dataClause;
  }
}

module.exports = UpdateCommentManager;
