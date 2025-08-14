const { DeleteBookmarkManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class DeleteBookmarkMcpController extends EngagementMcpController {
  constructor(params) {
    super("deleteBookmark", "deletebookmark", params);
    this.dataName = "bookmark";
    this.crudType = "delete";
  }

  createApiManager() {
    return new DeleteBookmarkManager(this.request, "mcp");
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
      accessToken: z
        .string()
        .optional()
        .describe(
          "The access token which is returned from a login request or given by user. This access token will override if there is any bearer or OAuth token in the mcp client. If not given the request will be made with the system (bearer or OAuth) token. For public routes you dont need to deifne any access token.",
        ),
      bookmarkId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that will be deleted",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "deleteBookmark",
    description: "Delete a bookmark for an article by user.",
    parameters: DeleteBookmarkMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const deleteBookmarkMcpController = new DeleteBookmarkMcpController(
        mcpParams,
      );
      try {
        const result = await deleteBookmarkMcpController.processRequest();
        //return DeleteBookmarkMcpController.getOutputSchema().parse(result);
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
