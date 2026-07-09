require('dotenv').config();
const { MongoClient } = require("mongodb");
const { mongoConnectionString } = require('./env.ts');

const client = new MongoClient(mongoConnectionString);

async function main() {
    try {
        const database = client.db('test');
        const collection = database.collection('user');

        const result = await collection.find({age: 30}).toArray();
        console.log(result);
    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

main();