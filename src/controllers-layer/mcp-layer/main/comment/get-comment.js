const { GetCommentManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class GetCommentMcpController extends EngagementMcpController {
  constructor(params) {
    super("getComment", "getcomment", params);
    this.dataName = "comment";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetCommentManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        comment: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            articleId: z
              .string()
              .uuid()
              .describe("ID of the article being commented on."),
            authorId: z
              .string()
              .uuid()
              .describe("ID of the user who posted the comment."),
            parentId: z
              .string()
              .uuid()
              .optional()
              .nullable()
              .describe(
                "If set, this is a reply to another comment (nested). Otherwise, a top-level comment.",
              ),
            content: z
              .string()
              .describe(
                "Contents of the comment (may include markdown or limited HTML).",
              ),
            isEdited: z
              .boolean()
              .optional()
              .nullable()
              .describe("True if the comment was edited after creation."),
            isVisible: z
              .boolean()
              .optional()
              .nullable()
              .describe(
                "Whether the comment is visible to others (can be toggled for moderation).",
              ),
            moderationStatus: z
              .enum(["pending", "approved", "blocked", "removed"])
              .optional()
              .nullable()
              .describe(
                "Moderation state for the comment: 0=pending, 1=approved, 2=blocked, 3=removed.",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "A comment on an article, which may be a direct comment or a reply to another comment. Supports moderation, visibility, editing, and nesting.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      commentId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that is queried",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "getComment",
    description: "Fetch a single comment by id.",
    parameters: GetCommentMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getCommentMcpController = new GetCommentMcpController(mcpParams);
      try {
        const result = await getCommentMcpController.processRequest();
        //return GetCommentMcpController.getOutputSchema().parse(result);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result),
            },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error: ${err.message}`,
            },
          ],
        };
      }
    },
  };
};
