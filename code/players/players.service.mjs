import { parse } from "csv-parse";
import fs from "fs";
import { connection } from "../database/db.mjs";

const parseBirthDate = (str) => {
    const [day, month, year] = str.split(".").map(Number);
    return new Date(Date.UTC(year, month - 1, day));
}

const importCSV = async(filePath, dbName, collName) => {
    const targetDb = dbName ? connection.useDb(dbName) : connection;
    const collection = targetDb.collection(collName || "players");

    const BATCH_SIZE = 1000;
    let batch = [];
    let totalInserted = 0;

    const parser = fs.createReadStream(filePath).pipe(
        parse({
            columns: true,
            skip_empty_lines: true,
            trim: true
        })
    );

    for await (const record of parser) {
        batch.push({
            team: record.Team,
            number: record["#"],
            pos: record["Pos."],
            fifaPopularName: record["FIFA Popular Name"],
            birthDate: parseBirthDate(record["Birth Date"]),
            shirtName: record["Shirt Name"],
            club: record.Club,
            height: parseFloat(record.Height),
            weight: parseFloat(record.Weight)
        });

        if (batch.length >= BATCH_SIZE) {
            const result = await collection.insertMany(batch, { ordered: false });
            totalInserted += result.insertedCount;
            batch = [];
            process.stdout.write(`\rInserted: ${totalInserted}`);
        }
    }

    if (batch.length > 0) {
        const result = await collection.insertMany(batch, { ordered: false });
        totalInserted += result.insertedCount;
    }

    return totalInserted;

}

export { importCSV };