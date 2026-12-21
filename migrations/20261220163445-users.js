// eslint-disable-next-line @typescript-eslint/no-require-imports
const users = require("./usersDatabase.json");

module.exports = {
  async up(db) {
    const collection = db.collection("users");
    const count = await collection.countDocuments();
    if (count > 0) {
      return;
    }
    await collection.insertMany(users);
  },

  async down(db) {
    const ids = users.map((user) => user.id);
    await db.collection("users").deleteMany({ id: { $in: ids } });
  },
};
