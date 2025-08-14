const { ListLikesManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class ListLikesMcpController extends EngagementMcpController {
  constructor(params) {
    super("listLikes", "listlikes", params);
    this.dataName = "likes";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListLikesManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        likes: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            userId: z
              .string()
              .uuid()
              .describe("ID of the user who liked the article."),
            articleId: z.string().uuid().describe("ID of the liked article."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "A single user's 'like' (recommendation) for a specific article. Only one like per user-article pair.",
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
    name: "listLikes",
    description: "List likes (per user, per article, etc).",
    parameters: ListLikesMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listLikesMcpController = new ListLikesMcpController(mcpParams);
      try {
        const result = await listLikesMcpController.processRequest();
        //return ListLikesMcpController.getOutputSchema().parse(result);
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
