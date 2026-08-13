import express from "express";
import bookingRoutes from "./routes/bookingRoutes.js";

const app = express();
app.use(express.json());
app.use("/api", bookingRoutes);

app.get("/test", (req, res) => {
  res.json({
    message: "La route fonctionne"
  });
});

const projectName: string = "recafacil-api";
console.log(projectName);


app.get("/", (req, res) => {
    res.json({
        message: "recafacil api fonctionne"
    });
});

app.listen(3000, () => {
    console.log('serveur ecoute sur le port 3000');
});