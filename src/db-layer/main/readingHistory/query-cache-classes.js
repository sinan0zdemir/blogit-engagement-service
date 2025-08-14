const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class ReadingHistoryQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("readingHistory", [], Op.and, Op.eq, input, wClause);
  }
}
class ReadingHistoryQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("readingHistory", []);
  }
}

module.exports = {
  ReadingHistoryQueryCache,
  ReadingHistoryQueryCacheInvalidator,
};
