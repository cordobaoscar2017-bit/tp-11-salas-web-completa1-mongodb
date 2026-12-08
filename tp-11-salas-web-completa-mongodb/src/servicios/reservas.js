const Reserva = require("../modelos/reservas");

function crearServicioReservas() {
  const camposPUT = [
    "estudiante",
    "email",
    "sala",
    "fecha",
    "turno",
    "personas",
    "estado",
  ];

  const camposPATCH = ["personas", "estado"];

  function seleccionarCampos(datos, camposPermitidos) {
    const resultado = {};

    for (const campo of camposPermitidos) {
      if (Object.hasOwn(datos, campo)) {
        resultado[campo] = datos[campo];
      }
    }

    return resultado;
  }

  async function listar(filtro = {}) {
    return await Reserva.find(filtro).lean();
  }

async function consultar(
  sala,
  orden = "estudiante",
  pagina = 1,
  limite = 2
) {
  const filtro = {};

  if (sala) {
    filtro.sala = sala.trim();
  }

  const ordenamientos = {
    estudiante: { estudiante: 1, _id: 1 },
    "personas-asc": { personas: 1, _id: 1 },
    "personas-desc": { personas: -1, _id: 1 },
  };

  const criterio = ordenamientos[orden];

  const salto = (pagina - 1) * limite;

  const total = await Reserva.countDocuments(filtro);

  const reservas = await Reserva.find(filtro)
  .select("estudiante email sala fecha turno personas estado")
  .sort(criterio)
  .skip(salto)
  .limit(limite)
  .lean();

  return {
    datos: reservas,
    pagina,
    limite,
    total,
    paginas: Math.ceil(total / limite),
  };
}

  async function buscarPorId(id) {
    return await Reserva.findById(id).lean();
  }

  async function contar() {
    return await Reserva.countDocuments();
  }

  async function crear(datos) {
    const nuevaReserva = await Reserva.create(datos);

    return nuevaReserva.toObject();
  }

  // PUT: reemplazo completo de los campos editables.
  async function reemplazar(id, datos) {
    const datosPermitidos = seleccionarCampos(datos, camposPUT);

    const reservaActualizada = await Reserva.findByIdAndUpdate(
      id,
      { $set: datosPermitidos },
      {
        new: true,
        runValidators: true,
        upsert: false,
      },
    );

    return reservaActualizada;
  }

  // PATCH: actualización parcial de personas y estado.
  async function actualizarParcial(id, datos) {
    const datosPermitidos = seleccionarCampos(datos, camposPATCH);

    const reservaActualizada = await Reserva.findByIdAndUpdate(
      id,
      { $set: datosPermitidos },
      {
        new: true,
        runValidators: true,
        upsert: false,
      },
    );

    return reservaActualizada;
  }

  // DELETE: eliminación física de una reserva.
  async function eliminar(id) {
    return await Reserva.findByIdAndDelete(id);
  }

  return {
    listar,
    consultar,
    buscarPorId,
    contar,
    crear,
    reemplazar,
    actualizarParcial,
    eliminar,
  };
}

module.exports = { crearServicioReservas };
