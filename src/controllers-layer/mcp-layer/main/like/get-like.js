const { GetLikeManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class GetLikeMcpController extends EngagementMcpController {
  constructor(params) {
    super("getLike", "getlike", params);
    this.dataName = "like";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetLikeManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        like: z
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
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      likeId: z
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
    name: "getLike",
    description: "Get a user&#39;s like for an article (by id).",
    parameters: GetLikeMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getLikeMcpController = new GetLikeMcpController(mcpParams);
      try {
        const result = await getLikeMcpController.processRequest();
        //return GetLikeMcpController.getOutputSchema().parse(result);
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
