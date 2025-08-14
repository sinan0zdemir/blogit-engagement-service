const { GetBookmarkManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class GetBookmarkMcpController extends EngagementMcpController {
  constructor(params) {
    super("getBookmark", "getbookmark", params);
    this.dataName = "bookmark";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetBookmarkManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        bookmark: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            userId: z
              .string()
              .uuid()
              .describe("User who bookmarked the article."),
            articleId: z
              .string()
              .uuid()
              .describe("ID of the bookmarked article."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "A user's bookmark of an article for quick access and persistent personal library. Only one per user-article pair.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      bookmarkId: z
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
    name: "getBookmark",
    description: "Get a bookmark by id.",
    parameters: GetBookmarkMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getBookmarkMcpController = new GetBookmarkMcpController(mcpParams);
      try {
        const result = await getBookmarkMcpController.processRequest();
        //return GetBookmarkMcpController.getOutputSchema().parse(result);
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
