export type SectionId =
  | 'inicio'
  | 'agenda'
  | 'solicitudes'
  | 'pacientes'
  | 'odontologos'
  | 'recordatorios'
  | 'usuarios'

export interface Section {
  id: SectionId
  label: string
  description: string
}

export const SECTIONS: readonly Section[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    description: 'Elige una sección del menú para comenzar.',
  },
  {
    id: 'agenda',
    label: 'Agenda y Citas',
    description: 'Consulta y organiza las citas programadas por día, semana y odontólogo.',
  },
  {
    id: 'solicitudes',
    label: 'Solicitudes de Reserva',
    description: 'Revisa las solicitudes de cita enviadas por los pacientes para aprobarlas o rechazarlas.',
  },
  {
    id: 'pacientes',
    label: 'Pacientes',
    description: 'Administra los datos de contacto y el historial de citas de cada paciente.',
  },
  {
    id: 'odontologos',
    label: 'Odontólogos y Horarios',
    description: 'Gestiona el equipo de odontólogos y sus horarios de atención.',
  },
  {
    id: 'recordatorios',
    label: 'Recordatorios',
    description: 'Configura los avisos que reciben los pacientes antes de cada cita.',
  },
  {
    id: 'usuarios',
    label: 'Usuarios y Permisos',
    description: 'Administra las cuentas con acceso al sistema y lo que cada una puede hacer.',
  },
]
