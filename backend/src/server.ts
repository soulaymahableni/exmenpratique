import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';

const app = express();
app.use(cors());
app.use(express.json());


const postList = [
  { id: '1', titre: 'Premier post', contenu: 'détails premier post' },
  { id: '2', titre: 'Deuxième post', contenu: 'détails deuxième post' },
  { id: '3', titre: 'Troisième post', contenu: 'détails troisième post' }
];


app.get('/postList', (req: Request, res: Response) => {
  res.json(postList);
});


const wwwPath = path.join(__dirname, 'www');
app.use(express.static(wwwPath));

app.use((req: Request, res: Response) => {
  res.sendFile(path.join(wwwPath, 'index.html'));
});


const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
