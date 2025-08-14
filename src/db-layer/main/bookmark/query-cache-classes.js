const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class BookmarkQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("bookmark", [], Op.and, Op.eq, input, wClause);
  }
}
class BookmarkQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("bookmark", []);
  }
}

module.exports = {
  BookmarkQueryCache,
  BookmarkQueryCacheInvalidator,
};
