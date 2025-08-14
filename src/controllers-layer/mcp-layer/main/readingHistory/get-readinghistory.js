const { GetReadingHistoryManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class GetReadingHistoryMcpController extends EngagementMcpController {
  constructor(params) {
    super("getReadingHistory", "getreadinghistory", params);
    this.dataName = "readingHistory";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetReadingHistoryManager(this.request, "mcp");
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
      readingHistoryId: z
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
    name: "getReadingHistory",
    description: "Get a user&#39;s reading history record for an article.",
    parameters: GetReadingHistoryMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getReadingHistoryMcpController = new GetReadingHistoryMcpController(
        mcpParams,
      );
      try {
        const result = await getReadingHistoryMcpController.processRequest();
        //return GetReadingHistoryMcpController.getOutputSchema().parse(result);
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
