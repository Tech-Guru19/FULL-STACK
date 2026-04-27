import express from "express"
const app = express();
import cors from "cors"
import getRandom from "./Mailer.js"
import connectSql from "./Sql.js";
app.use(cors());
app.use(express.json());
import emailjs from "@emailjs/nodejs"

// require('dotenv').config();

const connection = await connectSql()

const serverPort = process.env.PORT || 5687
emailjs.init({
    publicKey: 'xET-6G5nkOIlnhBWz',
    privateKey: 'buIjBrbcfRf3AqhwPUnAB',
});

const mailUser = () =>{
    const randomValue = getRandom()
    emailjs.send('service_lgh3hl3', 'template_irryds5', {
        email: "chizaramesther298@gmail.com",
        OTP: randomValue
    })
    .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
    })
    .catch((err) => {
        console.log('FAILED...', err);
    });
}


app.post("/signup", async(req, res)=>{
    const email = req.body?.email 
    const username = req.body?.username

    if (!email || !username) {
        res.status(501).json({message: "Please provide all credentials"})
        return
    }

    const command = 'INSERT INTO user_cred (email_address, username) VALUES (?,?)'
    const values = [email, username]
    try {
        const [result] = await connection.execute(command, values)
        res.status(201).json({message: "SUCCESSFUL"})
        console.log(result);
        
    } catch (error) {
        res.status(501).json({message: "Error saving to database"})
        console.log(error);
    }
})

app.get("/sendMail", (req, res) => {
    console.log(req.body);
})
app.get('/', (req, res) => {
    // res.json({ 'message': "I am running perfectly well" })
})

app.listen(serverPort, () => {
    console.log(`lift off !!! server is running at ${serverPort}`);

})