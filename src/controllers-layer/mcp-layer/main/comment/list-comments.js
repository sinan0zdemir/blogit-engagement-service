const { ListCommentsManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class ListCommentsMcpController extends EngagementMcpController {
  constructor(params) {
    super("listComments", "listcomments", params);
    this.dataName = "comments";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListCommentsManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        comments: z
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
          )
          .array(),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {};
  }
}

module.exports = (headers) => {
  return {
    name: "listComments",
    description:
      "List comments based on article, parent or status, for display.",
    parameters: ListCommentsMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listCommentsMcpController = new ListCommentsMcpController(
        mcpParams,
      );
      try {
        const result = await listCommentsMcpController.processRequest();
        //return ListCommentsMcpController.getOutputSchema().parse(result);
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
