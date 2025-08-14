const { ListFollowsManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class ListFollowsMcpController extends EngagementMcpController {
  constructor(params) {
    super("listFollows", "listfollows", params);
    this.dataName = "follows";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListFollowsManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        follows: z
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
    name: "listFollows",
    description:
      "List all follows (subscriptions) for a user, on authors/domains, or all followers for an entity.",
    parameters: ListFollowsMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listFollowsMcpController = new ListFollowsMcpController(mcpParams);
      try {
        const result = await listFollowsMcpController.processRequest();
        //return ListFollowsMcpController.getOutputSchema().parse(result);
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
