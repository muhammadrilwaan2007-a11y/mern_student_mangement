export function validateSchema(req, res, next) {

    const { name, email, departement, age } = req.body || {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof departement !== "string" ||
        typeof age !== "number"
    ) {
        return res.status(400).json({
            message: "Invalid input type"
        });
    }

    if (
        name.trim() === "" ||
        email.trim() === "" ||
        departement.trim() === "" ||
        !Number.isInteger(age) ||
        age < 18 ||
        age > 50
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    next();
}