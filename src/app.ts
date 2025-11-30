import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (req: express.Request, res: express.Response) => {
    res.status(200).send({message: 'Mongo homework'});
})

app.listen(3050, () => {
    console.log('Server running on port 3050');
})