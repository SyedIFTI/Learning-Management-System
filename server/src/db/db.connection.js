import mongoose from 'mongoose'
import { URI } from '../constants.js'

const DbConnection = async()=>{
    try {
 const ConnectionInstance  =  await  mongoose.connect(`${URI}`)
 console.log(`\n Connected to DB!!!  DB HOST :${ConnectionInstance.connection.host}`)
    } catch (error) {
    console.log("ERROR In Connection!!! :",error)
    process.exit(1)        
    }
}
export { DbConnection}