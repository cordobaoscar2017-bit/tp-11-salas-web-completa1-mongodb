const express = require("express");

function crearRouterReservas(controlador, validarReserva) {
  const router = express.Router();

  router.use((req, res, next) => {
    res.locals.seccion = "Reservas de salas";
    next();
  });

  router.get("/", controlador.listar);
  router.get("/nueva", controlador.nueva);

  // Mostrar formulario de edición.
  router.get("/:id/editar", controlador.editarFormulario);

  // Guardar reemplazo completo desde la web.
  router.post("/:id/editar", controlador.actualizar);

  router.get("/:id", controlador.detalle);

  router.post("/", validarReserva, controlador.crear);

  return router;
}

module.exports = { crearRouterReservas };
