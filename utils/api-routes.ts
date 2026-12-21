import {MongoClient} from "mongodb";

const client = new MongoClient(process.env.DELIVERY_SHOP_DB_URI!);

const clientPromise = client.connect();

export const getDB = async () => {
  const dbName = process.env.DELIVERY_SHOP_DB_NAME?.trim() ?? "deliveryshop";
  return (await clientPromise).db(dbName);
};