const { inject } = require("mindbricks-api-face");

module.exports = (app) => {
  const authUrl = (process.env.SERVICE_URL ?? "mindbricks.com").replace(
    process.env.SERVICE_SHORT_NAME,
    "auth",
  );

  const config = {
    name: "blogit - engagement",
    brand: {
      name: "blogit",
      image: "https://mindbricks.com/favicon.ico",
      moduleName: "engagement",
      version: process.env.SERVICE_VERSION || "1.0.0",
    },
    auth: {
      url: authUrl,
      loginPath: "/login",
      logoutPath: "/logout",
      currentUserPath: "/currentuser",
      authStrategy: "external",
      initialAuth: true,
    },
    dataObjects: [
      {
        name: "Comment",
        description:
          "A comment on an article, which may be a direct comment or a reply to another comment. Supports moderation, visibility, editing, and nesting.",
        reference: {
          tableName: "comment",
          properties: [
            {
              name: "articleId",
              type: "ID",
            },

            {
              name: "authorId",
              type: "ID",
            },

            {
              name: "parentId",
              type: "ID",
            },

            {
              name: "content",
              type: "Text",
            },

            {
              name: "isEdited",
              type: "Boolean",
            },

            {
              name: "isVisible",
              type: "Boolean",
            },

            {
              name: "moderationStatus",
              type: "Enum",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/comments/{commentId}",
            title: "getComment",
            query: [],

            parameters: [
              {
                key: "commentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/comments",
            title: "createComment",
            query: [],

            body: {
              type: "json",
              content: {
                articleId: "ID",
                parentId: "ID",
                content: "Text",
                isEdited: "Boolean",
                isVisible: "Boolean",
                moderationStatus: "Enum",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/comments/{commentId}",
            title: "updateComment",
            query: [],

            body: {
              type: "json",
              content: {
                content: "Text",
                isVisible: "Boolean",
                moderationStatus: "Enum",
              },
            },

            parameters: [
              {
                key: "commentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/comments/{commentId}",
            title: "deleteComment",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "commentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/comments",
            title: "listComments",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "Like",
        description:
          "A single user&#39;s &#39;like&#39; (recommendation) for a specific article. Only one like per user-article pair.",
        reference: {
          tableName: "like",
          properties: [
            {
              name: "userId",
              type: "ID",
            },

            {
              name: "articleId",
              type: "ID",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/likes/{likeId}",
            title: "getLike",
            query: [],

            parameters: [
              {
                key: "likeId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/likes",
            title: "createLike",
            query: [],

            body: {
              type: "json",
              content: {
                articleId: "ID",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/likes/{likeId}",
            title: "deleteLike",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "likeId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/likes",
            title: "listLikes",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "Bookmark",
        description:
          "A user&#39;s bookmark of an article for quick access and persistent personal library. Only one per user-article pair.",
        reference: {
          tableName: "bookmark",
          properties: [
            {
              name: "userId",
              type: "ID",
            },

            {
              name: "articleId",
              type: "ID",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/bookmarks/{bookmarkId}",
            title: "getBookmark",
            query: [],

            parameters: [
              {
                key: "bookmarkId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/bookmarks",
            title: "createBookmark",
            query: [],

            body: {
              type: "json",
              content: {
                articleId: "ID",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/bookmarks/{bookmarkId}",
            title: "deleteBookmark",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "bookmarkId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/bookmarks",
            title: "listBookmarks",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "ReadingHistory",
        description:
          "Tracks per-user reading activity on articles, including last read time and reading duration, for personalization and analytics.",
        reference: {
          tableName: "readingHistory",
          properties: [
            {
              name: "userId",
              type: "ID",
            },

            {
              name: "articleId",
              type: "ID",
            },

            {
              name: "lastReadAt",
              type: "Date",
            },

            {
              name: "readingSeconds",
              type: "Integer",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/readinghistories/{readingHistoryId}",
            title: "getReadingHistory",
            query: [],

            parameters: [
              {
                key: "readingHistoryId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/readinghistories",
            title: "createReadingHistory",
            query: [],

            body: {
              type: "json",
              content: {
                articleId: "ID",
                lastReadAt: "Date",
                readingSeconds: "Integer",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/readinghistories/{readingHistoryId}",
            title: "updateReadingHistory",
            query: [],

            body: {
              type: "json",
              content: {
                lastReadAt: "Date",
                readingSeconds: "Integer",
              },
            },

            parameters: [
              {
                key: "readingHistoryId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/readinghistories/{readingHistoryId}",
            title: "deleteReadingHistory",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "readingHistoryId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/readinghistory",
            title: "listReadingHistory",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "Follow",
        description:
          "Represents a user subscribing/following either an author or a domain. One per (userId, targetId, type) tuple.",
        reference: {
          tableName: "follow",
          properties: [
            {
              name: "userId",
              type: "ID",
            },

            {
              name: "targetId",
              type: "ID",
            },

            {
              name: "targetType",
              type: "Enum",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/follows/{followId}",
            title: "getFollow",
            query: [],

            parameters: [
              {
                key: "followId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/follows",
            title: "createFollow",
            query: [],

            body: {
              type: "json",
              content: {
                targetId: "ID",
                targetType: "Enum",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/follows/{followId}",
            title: "deleteFollow",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "followId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/follows",
            title: "listFollows",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },
    ],
  };

  inject(app, config);
};
