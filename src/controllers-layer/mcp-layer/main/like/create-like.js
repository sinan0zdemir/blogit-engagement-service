const { CreateLikeManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class CreateLikeMcpController extends EngagementMcpController {
  constructor(params) {
    super("createLike", "createlike", params);
    this.dataName = "like";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateLikeManager(this.request, "mcp");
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
      accessToken: z
        .string()
        .optional()
        .describe(
          "The access token which is returned from a login request or given by user. This access token will override if there is any bearer or OAuth token in the mcp client. If not given the request will be made with the system (bearer or OAuth) token. For public routes you dont need to deifne any access token.",
        ),
      articleId: z.string().uuid().describe("ID of the liked article."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createLike",
    description: "Like (recommend) an article for the current user.",
    parameters: CreateLikeMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createLikeMcpController = new CreateLikeMcpController(mcpParams);
      try {
        const result = await createLikeMcpController.processRequest();
        //return CreateLikeMcpController.getOutputSchema().parse(result);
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
