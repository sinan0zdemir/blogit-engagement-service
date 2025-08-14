const { getCommentById, getIdListOfCommentByField } = require("dbLayer");
const { getLikeById, getIdListOfLikeByField } = require("dbLayer");
const { getBookmarkById, getIdListOfBookmarkByField } = require("dbLayer");
const {
  getReadingHistoryById,
  getIdListOfReadingHistoryByField,
} = require("dbLayer");
const { getFollowById, getIdListOfFollowByField } = require("dbLayer");
const path = require("path");
const fs = require("fs");
const { ElasticIndexer } = require("serviceCommon");

const indexCommentData = async () => {
  const commentIndexer = new ElasticIndexer("comment", { isSilent: true });
  console.log("Starting to update indexes for Comment");

  const idList = (await getIdListOfCommentByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getCommentById(chunk);
    if (dataList.length) {
      await commentIndexer.indexBulkData(dataList);
      await commentIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexLikeData = async () => {
  const likeIndexer = new ElasticIndexer("like", { isSilent: true });
  console.log("Starting to update indexes for Like");

  const idList = (await getIdListOfLikeByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getLikeById(chunk);
    if (dataList.length) {
      await likeIndexer.indexBulkData(dataList);
      await likeIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexBookmarkData = async () => {
  const bookmarkIndexer = new ElasticIndexer("bookmark", { isSilent: true });
  console.log("Starting to update indexes for Bookmark");

  const idList = (await getIdListOfBookmarkByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getBookmarkById(chunk);
    if (dataList.length) {
      await bookmarkIndexer.indexBulkData(dataList);
      await bookmarkIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexReadingHistoryData = async () => {
  const readingHistoryIndexer = new ElasticIndexer("readingHistory", {
    isSilent: true,
  });
  console.log("Starting to update indexes for ReadingHistory");

  const idList =
    (await getIdListOfReadingHistoryByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getReadingHistoryById(chunk);
    if (dataList.length) {
      await readingHistoryIndexer.indexBulkData(dataList);
      await readingHistoryIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexFollowData = async () => {
  const followIndexer = new ElasticIndexer("follow", { isSilent: true });
  console.log("Starting to update indexes for Follow");

  const idList = (await getIdListOfFollowByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getFollowById(chunk);
    if (dataList.length) {
      await followIndexer.indexBulkData(dataList);
      await followIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const syncElasticIndexData = async () => {
  const startTime = new Date();
  console.log("syncElasticIndexData started", startTime);

  try {
    const dataCount = await indexCommentData();
    console.log(
      "Comment agregated data is indexed, total comments:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing Comment data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexLikeData();
    console.log("Like agregated data is indexed, total likes:", dataCount);
  } catch (err) {
    console.log("Elastic Index Error When Syncing Like data", err.toString());
  }

  try {
    const dataCount = await indexBookmarkData();
    console.log(
      "Bookmark agregated data is indexed, total bookmarks:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing Bookmark data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexReadingHistoryData();
    console.log(
      "ReadingHistory agregated data is indexed, total readingHistories:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing ReadingHistory data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexFollowData();
    console.log("Follow agregated data is indexed, total follows:", dataCount);
  } catch (err) {
    console.log("Elastic Index Error When Syncing Follow data", err.toString());
  }

  const elapsedTime = new Date() - startTime;
  console.log("initElasticIndexData ended -> elapsedTime:", elapsedTime);
};

module.exports = syncElasticIndexData;
