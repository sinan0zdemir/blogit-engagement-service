const { DeleteReadingHistoryManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class DeleteReadingHistoryMcpController extends EngagementMcpController {
  constructor(params) {
    super("deleteReadingHistory", "deletereadinghistory", params);
    this.dataName = "readingHistory";
    this.crudType = "delete";
  }

  createApiManager() {
    return new DeleteReadingHistoryManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        readingHistory: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            userId: z.string().uuid().describe("User who read the article."),
            articleId: z
              .string()
              .uuid()
              .describe("ID of the article read by the user."),
            lastReadAt: z
              .string()
              .describe("Date/time this user last read this article."),
            readingSeconds: z
              .number()
              .int()
              .optional()
              .nullable()
              .describe("Total seconds spent reading the article."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Tracks per-user reading activity on articles, including last read time and reading duration, for personalization and analytics.",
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
      readingHistoryId: z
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
    name: "deleteReadingHistory",
    description: "Delete (soft delete) a reading history record.",
    parameters: DeleteReadingHistoryMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const deleteReadingHistoryMcpController =
        new DeleteReadingHistoryMcpController(mcpParams);
      try {
        const result = await deleteReadingHistoryMcpController.processRequest();
        //return DeleteReadingHistoryMcpController.getOutputSchema().parse(result);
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
