const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class LikeQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("like", [], Op.and, Op.eq, input, wClause);
  }
}
class LikeQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("like", []);
  }
}

module.exports = {
  LikeQueryCache,
  LikeQueryCacheInvalidator,
};
