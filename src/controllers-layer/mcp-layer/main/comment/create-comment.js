const { CreateCommentManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class CreateCommentMcpController extends EngagementMcpController {
  constructor(params) {
    super("createComment", "createcomment", params);
    this.dataName = "comment";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateCommentManager(this.request, "mcp");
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
      accessToken: z
        .string()
        .optional()
        .describe(
          "The access token which is returned from a login request or given by user. This access token will override if there is any bearer or OAuth token in the mcp client. If not given the request will be made with the system (bearer or OAuth) token. For public routes you dont need to deifne any access token.",
        ),
      articleId: z
        .string()
        .uuid()
        .describe("ID of the article being commented on."),

      parentId: z
        .string()
        .uuid()
        .optional()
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
        .describe("True if the comment was edited after creation."),

      isVisible: z
        .boolean()
        .optional()
        .describe(
          "Whether the comment is visible to others (can be toggled for moderation).",
        ),

      moderationStatus: z
        .enum([])
        .optional()
        .describe(
          "Moderation state for the comment: 0=pending, 1=approved, 2=blocked, 3=removed.",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createComment",
    description: "Create a new comment (or reply).",
    parameters: CreateCommentMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createCommentMcpController = new CreateCommentMcpController(
        mcpParams,
      );
      try {
        const result = await createCommentMcpController.processRequest();
        //return CreateCommentMcpController.getOutputSchema().parse(result);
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
