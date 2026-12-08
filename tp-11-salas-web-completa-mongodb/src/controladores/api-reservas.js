function crearControladorApiReservas(servicio) {
  function representarReserva(reserva) {
    return {
      id: String(reserva._id),
      estudiante: reserva.estudiante,
      email: reserva.email,
      sala: reserva.sala,
      fecha: reserva.fecha,
      turno: reserva.turno,
      personas: reserva.personas,
      estado: reserva.estado,
    };
  }

  function validarId(id) {
    return /^[a-fA-F0-9]{24}$/.test(id);
  }

async function listar(req, res) {
  const parametros = Object.keys(req.query);
  const permitidos = ["sala", "orden", "pagina", "limite"];

  if (parametros.some((parametro) => !permitidos.includes(parametro))) {
    return res.status(400).json({
      error: "Hay parámetros no permitidos.",
    });
  }

  let sala;
  let orden = "estudiante";
  let pagina = 1;
  let limite = 2;

  if (req.query.sala !== undefined) {
    if (
      typeof req.query.sala !== "string" ||
      !req.query.sala.trim()
    ) {
      return res.status(400).json({
        error: "El filtro sala debe ser un texto válido.",
      });
    }

    sala = req.query.sala.trim();
  }

  if (req.query.orden !== undefined) {
    if (
      typeof req.query.orden !== "string" ||
      !["estudiante", "personas-asc", "personas-desc"].includes(req.query.orden)
    ) {
      return res.status(400).json({
        error: "El orden indicado no es válido.",
      });
    }

    orden = req.query.orden;
  }

  if (req.query.pagina !== undefined) {
    if (typeof req.query.pagina !== "string") {
      return res.status(400).json({
        error: "La página debe ser un número entero entre 1 y 1000.",
      });
    }

    pagina = Number(req.query.pagina);

    if (!Number.isInteger(pagina) || pagina < 1 || pagina > 1000) {
      return res.status(400).json({
        error: "La página debe ser un número entero entre 1 y 1000.",
      });
    }
  }

  if (req.query.limite !== undefined) {
    if (typeof req.query.limite !== "string") {
      return res.status(400).json({
        error: "El límite debe ser un número entero entre 1 y 20.",
      });
    }

    limite = Number(req.query.limite);

    if (!Number.isInteger(limite) || limite < 1 || limite > 20) {
      return res.status(400).json({
        error: "El límite debe ser un número entero entre 1 y 20.",
      });
    }
  }

  const resultado = await servicio.consultar(
    sala,
    orden,
    pagina,
    limite
  );

  res.json({
    ...resultado,
    datos: resultado.datos.map(representarReserva),
  });
}

  async function detalle(req, res) {
    const { id } = req.params;

    if (!validarId(id)) {
      return res.status(400).json({
        error: "El identificador de reserva no es válido.",
      });
    }

    const reserva = await servicio.buscarPorId(id);

    if (!reserva) {
      return res.status(404).json({
        error: "No se encontró la reserva solicitada.",
      });
    }

    res.json(representarReserva(reserva));
  }

  async function crear(req, res) {
    const reserva = await servicio.crear(req.reservaValidada);
    const respuesta = representarReserva(reserva);

    res.status(201).location(`/api/reservas/${respuesta.id}`).json(respuesta);
  }

  async function reemplazar(req, res) {
    const { id } = req.params;

    if (!validarId(id)) {
      return res.status(400).json({
        error: "El identificador de reserva no es válido.",
      });
    }

    const reserva = await servicio.reemplazar(id, req.reservaValidada);

    if (!reserva) {
      return res.status(404).json({
        error: "No se encontró la reserva que se desea reemplazar.",
      });
    }

    res.json(representarReserva(reserva));
  }

  async function actualizarParcial(req, res) {
    const { id } = req.params;

    if (!validarId(id)) {
      return res.status(400).json({
        error: "El identificador de reserva no es válido.",
      });
    }

    const reserva = await servicio.actualizarParcial(id, req.reservaValidada);

    if (!reserva) {
      return res.status(404).json({
        error: "No se encontró la reserva que se desea modificar.",
      });
    }

    res.json(representarReserva(reserva));
  }

  async function eliminar(req, res) {
    const { id } = req.params;

    if (!validarId(id)) {
      return res.status(400).json({
        error: "El identificador de reserva no es válido.",
      });
    }

    const reserva = await servicio.eliminar(id);

    if (!reserva) {
      return res.status(404).json({
        error: "No se encontró la reserva que se desea eliminar.",
      });
    }

    return res.status(204).end();
  }

  return {
    listar,
    detalle,
    crear,
    reemplazar,
    actualizarParcial,
    eliminar,
  };
}

module.exports = { crearControladorApiReservas };
