module.exports = {
  async up(db) {
    const col = db.collection("articles");
    const docs = await col.find().sort({ _id: 1 }).toArray();
    const seenIds = new Set();

    for (const doc of docs) {
      if (typeof doc.id !== "number") {
        continue;
      }
      if (seenIds.has(doc.id)) {
        await col.deleteOne({ _id: doc._id });
      } else {
        seenIds.add(doc.id);
      }
    }

    await col.createIndex({ id: 1 }, { unique: true });
  },
};