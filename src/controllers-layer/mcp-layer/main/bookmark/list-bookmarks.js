const { ListBookmarksManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class ListBookmarksMcpController extends EngagementMcpController {
  constructor(params) {
    super("listBookmarks", "listbookmarks", params);
    this.dataName = "bookmarks";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListBookmarksManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        bookmarks: z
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
    name: "listBookmarks",
    description: "List bookmarks per user, per article, etc.",
    parameters: ListBookmarksMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listBookmarksMcpController = new ListBookmarksMcpController(
        mcpParams,
      );
      try {
        const result = await listBookmarksMcpController.processRequest();
        //return ListBookmarksMcpController.getOutputSchema().parse(result);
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
