import crypto from "crypto";

export const getLevel1 = (req, res) => {
    res.render("levels/level1", { title: "Poziom 1" });
};

export const getLevel2 = (req, res) => {
    res.set("X-Next-Level", "/vortex-hidden-gate");
    res.render("levels/level2", { title: "Poziom 2" });
};

export const getLevel3 = (req, res) => {
    const token = Buffer.from("base64-is-easy").toString("base64");
    res.cookie("session_token", token, { httpOnly: false });
    res.render("levels/level3", { title: "Poziom 3" });
};

export const getLevel4 = (req, res) => {
    const { token } = req.query;
    if (token === "base64-is-easy") {
        res.render("levels/level4", { title: "Poziom 4" });
    } else {
        res.status(403).send("Nieautoryzowany token. Sprawdź cookies i spróbuj ponownie.");
    }
};

export const getLevel5 = (req, res) => {
    const wordToHash = process.env.SECRET_WORD;
    const algorithm = process.env.HASH_ALGORITHM;

    res.render("levels/level5", {
        title: "Poziom 5",
        word: wordToHash,
        algorithm: algorithm
    });
};

export const postLevel5 = (req, res) => {
    const { hashResult } = req.body;
    const word = process.env.SECRET_WORD;
    const algorithm = process.env.HASH_ALGORITHM;
    const correctHash = crypto.createHash(algorithm).update(word).digest("hex");

    if (hashResult && hashResult.toLowerCase().trim() === correctHash) {
        res.redirect("/victory");
    } else {
        res.render("levels/level5", {
            title: "Poziom 5",
            error: `Niepoprawny hash. Upewnij się, że używasz ${algorithm}!`,
            word: word,
            algorithm: algorithm
        });
    }
};

export const getVictory = (req, res) => {
    res.render("levels/victory", { title: "Zwycięstwo" });
};
