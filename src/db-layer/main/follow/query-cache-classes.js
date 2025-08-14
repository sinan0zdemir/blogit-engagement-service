const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class FollowQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("follow", [], Op.and, Op.eq, input, wClause);
  }
}
class FollowQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("follow", []);
  }
}

module.exports = {
  FollowQueryCache,
  FollowQueryCacheInvalidator,
};
