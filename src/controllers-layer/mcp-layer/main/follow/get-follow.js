const { GetFollowManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class GetFollowMcpController extends EngagementMcpController {
  constructor(params) {
    super("getFollow", "getfollow", params);
    this.dataName = "follow";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetFollowManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        follow: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            userId: z.string().uuid().describe("ID of the follower."),
            targetId: z
              .string()
              .uuid()
              .describe(
                "ID of the entity being followed/subscribed. (Could be domainId or authorId)",
              ),
            targetType: z
              .enum(["author", "domain"])
              .describe(
                "Type of the follow/subscribe. 0=author (user), 1=domain.",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Represents a user subscribing/following either an author or a domain. One per (userId, targetId, type) tuple.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      followId: z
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
    name: "getFollow",
    description: "Get a follow/subscription record.",
    parameters: GetFollowMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getFollowMcpController = new GetFollowMcpController(mcpParams);
      try {
        const result = await getFollowMcpController.processRequest();
        //return GetFollowMcpController.getOutputSchema().parse(result);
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
