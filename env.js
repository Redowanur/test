const mongoConnectionString = process.env.MONGODB_CONNECTION_STRING;
const port=process.env.PORT;

module.exports={
    mongoConnectionString,
    port
}