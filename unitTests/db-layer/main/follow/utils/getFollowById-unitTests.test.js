const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getFollowById module", () => {
  let sandbox;
  let getFollowById;
  let FollowStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Follow" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    FollowStub = {
      findOne: sandbox.stub().resolves({
        getData: () => fakeData,
      }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
    };

    getFollowById = proxyquire(
      "../../../../../src/db-layer/main/Follow/utils/getFollowById",
      {
        models: { Follow: FollowStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getFollowById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getFollowById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(FollowStub.findOne);
      sinon.assert.calledWith(
        FollowStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getFollowById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(FollowStub.findAll);
      sinon.assert.calledWithMatch(FollowStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      FollowStub.findOne.resolves(null);
      const result = await getFollowById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      FollowStub.findAll.resolves([]);
      const result = await getFollowById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      FollowStub.findOne.rejects(new Error("DB failure"));
      try {
        await getFollowById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingFollowById");
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      FollowStub.findAll.rejects(new Error("array failure"));
      try {
        await getFollowById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingFollowById");
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      FollowStub.findOne.resolves({ getData: () => undefined });
      const result = await getFollowById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      FollowStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getFollowById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
