import { connectDB } from "../server";
import db from "../config/db";


jest.mock('../config/db')

describe("connectDB", () => {
    it('should handle database connection errors', async () => {
        jest.spyOn(db, 'authenticate').mockRejectedValue(new Error('Error al conectar con la BBDD'));
        const consoleSpy = jest.spyOn(console, 'log')
        await connectDB();
        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Error al conectar con la BBDD'));
    })
})