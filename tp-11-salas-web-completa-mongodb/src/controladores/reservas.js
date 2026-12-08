function crearControladorReservas(servicio, salasPermitidas) {
  function inicio(req, res) {
    res.render("inicio", {
      titulo: "Reservas de salas",
    });
  }

  async function estado(req, res) {
    const cantidad = await servicio.contar();

    res.json({
      servicio: "activo",
      reservas: cantidad,
      solicitudId: res.locals.solicitudId,
    });
  }

  async function listar(req, res) {
    const documentos = await servicio.listar();

    const reservas = documentos.map((reserva) => ({
      ...reserva,
      id: String(reserva._id),
    }));

    res.render("reservas/lista", {
      titulo: "Listado de reservas",
      reservas,
    });
  }

  function nueva(req, res) {
    res.render("nueva", {
      titulo: "Nueva reserva",
      salas: salasPermitidas,
      valores: {},
    });
  }

  async function detalle(req, res) {
    const id = req.params.id;

    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      return res.status(400).render("no-encontrado", {
        titulo: "Identificador incorrecto",
        mensaje: "El identificador de la reserva no es válido.",
      });
    }

    const documento = await servicio.buscarPorId(id);

    if (!documento) {
      return res.status(404).render("no-encontrado", {
        titulo: "Reserva no encontrada",
        mensaje: "La reserva solicitada no existe.",
      });
    }

    const reserva = {
      ...documento,
      id: String(documento._id),
    };

    res.render("reservas/detalle", {
      titulo: "Detalle de reserva",
      reserva,
    });
  }

  async function crear(req, res) {
    await servicio.crear(req.reservaValidada);
    res.redirect("/reservas");
  }

  async function editarFormulario(req, res) {
    const id = req.params.id;

    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      return res.status(400).render("no-encontrado", {
        titulo: "Identificador incorrecto",
        mensaje: "El identificador de la reserva no es válido.",
      });
    }

    const documento = await servicio.buscarPorId(id);

    if (!documento) {
      return res.status(404).render("no-encontrado", {
        titulo: "Reserva no encontrada",
        mensaje: "La reserva solicitada no existe.",
      });
    }

    const reserva = {
      ...documento,
      id: String(documento._id),
    };

    res.render("reservas/editar", {
      titulo: "Editar reserva",
      reserva,
      salas: salasPermitidas,
      error: null,
    });
  }

  async function actualizar(req, res) {
    const id = req.params.id;

    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      return res.status(400).render("no-encontrado", {
        titulo: "Identificador incorrecto",
        mensaje: "El identificador de la reserva no es válido.",
      });
    }

    const documento = await servicio.buscarPorId(id);

    if (!documento) {
      return res.status(404).render("no-encontrado", {
        titulo: "Reserva no encontrada",
        mensaje: "La reserva solicitada no existe.",
      });
    }

    const reserva = {
      ...documento,
      id: String(documento._id),
    };

res.locals.contextoEdicion = {
  id,
  valores: req.body,
  reserva: { ...reserva, ...req.body },
  salas: salasPermitidas,
};

    const camposPermitidos = [
      "estudiante",
      "email",
      "sala",
      "fecha",
      "turno",
      "personas",
      "estado",
    ];

    const camposRecibidos = Object.keys(req.body);

    const camposFaltantes = camposPermitidos.filter(
      (campo) => !Object.hasOwn(req.body, campo)
    );

    const camposExtra = camposRecibidos.filter(
      (campo) => !camposPermitidos.includes(campo)
    );

    const datos = {};

    for (const campo of camposPermitidos) {
      if (typeof req.body[campo] !== "string") {
        return res.status(400).render("reservas/editar", {
          titulo: "Editar reserva",
          reserva: { ...reserva, ...req.body },
          salas: salasPermitidas,
          error: "Todos los campos deben contener un único valor de texto.",
        });
      }

      datos[campo] = req.body[campo].trim();
    }

    let error = null;

    if (camposFaltantes.length || camposExtra.length) {
      error = "Debe enviar exactamente los siete campos solicitados.";
    } else if (
      !datos.estudiante ||
      !datos.email ||
      !datos.sala ||
      !datos.fecha ||
      !datos.turno ||
      !datos.personas ||
      !datos.estado
    ) {
      error = "Todos los campos son obligatorios.";
    } else if (!datos.email.includes("@")) {
      error = "El correo electrónico debe contener @.";
    } else if (!salasPermitidas.includes(datos.sala)) {
      error = "La sala seleccionada no es válida.";
    } else if (!["Mañana", "Tarde", "Noche"].includes(datos.turno)) {
      error = "El turno seleccionado no es válido.";
    } else if (!["pendiente", "confirmada"].includes(datos.estado)) {
      error = "El estado seleccionado no es válido.";
    } else {
      const personas = Number(datos.personas);

      if (
        !Number.isFinite(personas) ||
        !Number.isInteger(personas) ||
        personas < 1 ||
        personas > 6
      ) {
        error = "La cantidad de personas debe ser un número entero entre 1 y 6.";
      } else {
        datos.personas = personas;
      }
    }

    if (error) {
      return res.status(400).render("reservas/editar", {
        titulo: "Editar reserva",
        reserva: { ...reserva, ...req.body },
        salas: salasPermitidas,
        error,
      });
    }

    const actualizada = await servicio.reemplazar(id, datos);

    if (!actualizada) {
      return res.status(404).render("no-encontrado", {
        titulo: "Reserva no encontrada",
        mensaje: "La reserva solicitada no existe.",
      });
    }

    return res.redirect(303, `/reservas/${id}`);
  }

  return {
    inicio,
    estado,
    listar,
    nueva,
    detalle,
    crear,
    editarFormulario,
    actualizar,
  };
}

module.exports = { crearControladorReservas };




