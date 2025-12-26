const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {

    it("GET /cafes devuelve status 200 y un arreglo de objetos", async () => {
        const response = await request(server).get("/cafes").send();
        expect(response.statusCode).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBeGreaterThan(0);
    });

    it("DELETE /cafes/:id devuelve 404 al intentar eliminar un id inexistente", async () => {
        const jwt = "token_de_prueba";
        const idInexistente = 9999;
        const response = await request(server)
            .delete(`/cafes/${idInexistente}`)
            .set("Authorization", jwt)
            .send();
        expect(response.statusCode).toBe(404);
    });

    it("POST /cafes agrega un nuevo café y devuelve status 201", async () => {
        const nuevoCafe = {
            id: Math.floor(Math.random() * 999),
            nombre: "Café Testing"
        };
        const response = await request(server).post("/cafes").send(nuevoCafe);
        expect(response.statusCode).toBe(201);
        expect(response.body).toContainEqual(nuevoCafe);
    });

    it("PUT /cafes/:id devuelve 400 si el ID del parámetro no coincide con el del cuerpo", async () => {
        const idParametro = 1;
        const cafePayload = {
            id: 2,
            nombre: "Café Actualizado"
        };
        const response = await request(server)
            .put(`/cafes/${idParametro}`)
            .send(cafePayload);
        expect(response.statusCode).toBe(400);
    });

});