const { CreateFollowManager } = require("managers");
const { z } = require("zod");

const EngagementMcpController = require("../../EngagementServiceMcpController");

class CreateFollowMcpController extends EngagementMcpController {
  constructor(params) {
    super("createFollow", "createfollow", params);
    this.dataName = "follow";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateFollowManager(this.request, "mcp");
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
      accessToken: z
        .string()
        .optional()
        .describe(
          "The access token which is returned from a login request or given by user. This access token will override if there is any bearer or OAuth token in the mcp client. If not given the request will be made with the system (bearer or OAuth) token. For public routes you dont need to deifne any access token.",
        ),
      targetId: z
        .string()
        .uuid()
        .describe(
          "ID of the entity being followed/subscribed. (Could be domainId or authorId)",
        ),

      targetType: z
        .enum([])
        .describe("Type of the follow/subscribe. 0=author (user), 1=domain."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createFollow",
    description: "Follow an author or subscribe to a domain.",
    parameters: CreateFollowMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createFollowMcpController = new CreateFollowMcpController(
        mcpParams,
      );
      try {
        const result = await createFollowMcpController.processRequest();
        //return CreateFollowMcpController.getOutputSchema().parse(result);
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
