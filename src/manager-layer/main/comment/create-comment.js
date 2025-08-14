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
const { dbCreateComment } = require("dbLayer");

class CreateCommentManager extends CommentManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createComment",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "comment";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.articleId = this.articleId;
    jsonObj.authorId = this.authorId;
    jsonObj.parentId = this.parentId;
    jsonObj.content = this.content;
    jsonObj.isEdited = this.isEdited;
    jsonObj.isVisible = this.isVisible;
    jsonObj.moderationStatus = this.moderationStatus;
  }

  readRestParameters(request) {
    this.articleId = request.body?.articleId;
    this.authorId = request.session?.userId;
    this.parentId = request.body?.parentId;
    this.content = request.body?.content;
    this.isEdited = request.body?.isEdited;
    this.isVisible = request.body?.isVisible;
    this.moderationStatus = request.body?.moderationStatus;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.articleId = request.mcpParams.articleId;
    this.authorId = request.session.userId;
    this.parentId = request.mcpParams.parentId;
    this.content = request.mcpParams.content;
    this.isEdited = request.mcpParams.isEdited;
    this.isVisible = request.mcpParams.isVisible;
    this.moderationStatus = request.mcpParams.moderationStatus;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.articleId == null) {
      throw new BadRequestError("errMsg_articleIdisRequired");
    }

    if (this.authorId == null) {
      throw new BadRequestError("errMsg_authorIdisRequired");
    }

    if (this.content == null) {
      throw new BadRequestError("errMsg_contentisRequired");
    }

    // ID
    if (
      this.articleId &&
      !isValidObjectId(this.articleId) &&
      !isValidUUID(this.articleId)
    ) {
      throw new BadRequestError("errMsg_articleIdisNotAValidID");
    }

    // ID
    if (
      this.authorId &&
      !isValidObjectId(this.authorId) &&
      !isValidUUID(this.authorId)
    ) {
      throw new BadRequestError("errMsg_authorIdisNotAValidID");
    }

    // ID
    if (
      this.parentId &&
      !isValidObjectId(this.parentId) &&
      !isValidUUID(this.parentId)
    ) {
      throw new BadRequestError("errMsg_parentIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.comment?.authorId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateComment function to create the comment and return the result to the controller
    const comment = await dbCreateComment(this);

    return comment;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.commentId = this.id;
    if (!this.commentId) this.commentId = newUUID(false);

    const dataClause = {
      id: this.commentId,
      articleId: this.articleId,
      authorId: this.authorId,
      parentId: this.parentId,
      content: this.content,
      isEdited: this.isEdited,
      isVisible: this.isVisible,
      moderationStatus: this.moderationStatus,
    };

    return dataClause;
  }
}

module.exports = CreateCommentManager;
