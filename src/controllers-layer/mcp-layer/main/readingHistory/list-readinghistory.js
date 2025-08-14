const { ListReadingHistoryManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class ListReadingHistoryMcpController extends EngagementMcpController {
  constructor(params) {
    super("listReadingHistory", "listreadinghistory", params);
    this.dataName = "readingHistories";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListReadingHistoryManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        readingHistories: z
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
    name: "listReadingHistory",
    description: "List reading activity for a user, or per article.",
    parameters: ListReadingHistoryMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listReadingHistoryMcpController =
        new ListReadingHistoryMcpController(mcpParams);
      try {
        const result = await listReadingHistoryMcpController.processRequest();
        //return ListReadingHistoryMcpController.getOutputSchema().parse(result);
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
