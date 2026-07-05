// Weekly class schedule data model.
// id must be unique and stable — used as the localStorage booking key.
export const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export const TIPOS_CLASE = [
  "Funcional",
  "Spinning",
  "CrossFit",
  "Yoga",
  "Boxeo",
  "Musculación libre",
];

export const HORARIOS_INICIALES = [
  { id: "lun-0700-func", day: "Lunes", time: "07:00", className: "Funcional", instructor: "Marina Sosa", spotsLeft: 8 },
  { id: "lun-0900-yoga", day: "Lunes", time: "09:00", className: "Yoga", instructor: "Celeste Funes", spotsLeft: 6 },
  { id: "lun-1200-spin", day: "Lunes", time: "12:00", className: "Spinning", instructor: "Tomás Ibáñez", spotsLeft: 0 },
  { id: "lun-1800-cross", day: "Lunes", time: "18:00", className: "CrossFit", instructor: "Bruno Aguirre", spotsLeft: 3 },
  { id: "lun-1930-box", day: "Lunes", time: "19:30", className: "Boxeo", instructor: "Federico Luna", spotsLeft: 5 },
  { id: "lun-2030-musc", day: "Lunes", time: "20:30", className: "Musculación libre", instructor: "Marina Sosa", spotsLeft: 10 },

  { id: "mar-0700-spin", day: "Martes", time: "07:00", className: "Spinning", instructor: "Tomás Ibáñez", spotsLeft: 4 },
  { id: "mar-0900-func", day: "Martes", time: "09:00", className: "Funcional", instructor: "Bruno Aguirre", spotsLeft: 7 },
  { id: "mar-1200-yoga", day: "Martes", time: "12:00", className: "Yoga", instructor: "Celeste Funes", spotsLeft: 0 },
  { id: "mar-1800-box", day: "Martes", time: "18:00", className: "Boxeo", instructor: "Federico Luna", spotsLeft: 2 },
  { id: "mar-1930-cross", day: "Martes", time: "19:30", className: "CrossFit", instructor: "Bruno Aguirre", spotsLeft: 6 },

  { id: "mie-0700-func", day: "Miércoles", time: "07:00", className: "Funcional", instructor: "Marina Sosa", spotsLeft: 9 },
  { id: "mie-0900-musc", day: "Miércoles", time: "09:00", className: "Musculación libre", instructor: "Tomás Ibáñez", spotsLeft: 12 },
  { id: "mie-1200-spin", day: "Miércoles", time: "12:00", className: "Spinning", instructor: "Tomás Ibáñez", spotsLeft: 5 },
  { id: "mie-1800-yoga", day: "Miércoles", time: "18:00", className: "Yoga", instructor: "Celeste Funes", spotsLeft: 4 },
  { id: "mie-1930-cross", day: "Miércoles", time: "19:30", className: "CrossFit", instructor: "Bruno Aguirre", spotsLeft: 0 },
  { id: "mie-2030-box", day: "Miércoles", time: "20:30", className: "Boxeo", instructor: "Federico Luna", spotsLeft: 3 },

  { id: "jue-0700-spin", day: "Jueves", time: "07:00", className: "Spinning", instructor: "Tomás Ibáñez", spotsLeft: 6 },
  { id: "jue-0900-func", day: "Jueves", time: "09:00", className: "Funcional", instructor: "Marina Sosa", spotsLeft: 8 },
  { id: "jue-1200-musc", day: "Jueves", time: "12:00", className: "Musculación libre", instructor: "Bruno Aguirre", spotsLeft: 11 },
  { id: "jue-1800-box", day: "Jueves", time: "18:00", className: "Boxeo", instructor: "Federico Luna", spotsLeft: 0 },
  { id: "jue-1930-yoga", day: "Jueves", time: "19:30", className: "Yoga", instructor: "Celeste Funes", spotsLeft: 5 },

  { id: "vie-0700-func", day: "Viernes", time: "07:00", className: "Funcional", instructor: "Marina Sosa", spotsLeft: 7 },
  { id: "vie-0900-cross", day: "Viernes", time: "09:00", className: "CrossFit", instructor: "Bruno Aguirre", spotsLeft: 4 },
  { id: "vie-1200-spin", day: "Viernes", time: "12:00", className: "Spinning", instructor: "Tomás Ibáñez", spotsLeft: 0 },
  { id: "vie-1800-box", day: "Viernes", time: "18:00", className: "Boxeo", instructor: "Federico Luna", spotsLeft: 6 },
  { id: "vie-1930-musc", day: "Viernes", time: "19:30", className: "Musculación libre", instructor: "Marina Sosa", spotsLeft: 9 },

  { id: "sab-0900-func", day: "Sábado", time: "09:00", className: "Funcional", instructor: "Bruno Aguirre", spotsLeft: 10 },
  { id: "sab-1200-yoga", day: "Sábado", time: "12:00", className: "Yoga", instructor: "Celeste Funes", spotsLeft: 8 },
];
